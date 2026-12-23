import sql from "mssql";
import { PRICE } from "@/lib/offer";

/**
 * Saves landing-page orders into dbo.TblOrders (database RishikulHerbs).
 * Server-only: the connection string comes from DB_CONNECTION_STRING.
 *
 * OrderId is generated as RKHVKB00001, RKHVKB00002, ... (at least 5 digits;
 * after RKHVKB99999 it simply continues with RKHVKB100000).
 */

export const ORDER_ID_PREFIX = "RKHVKB";
export const PRODUCT_NAME = "Ayurvedic Bullet Capsule";

export type NewOrder = {
  name: string;
  phone: string;
  city: string;
  /** Domain the order came from, stored in WebsiteSource and ChannelName. */
  websiteSource: string;
  /** utm_source / sub2 of the ad click, if any. */
  trafficSource: string;
};

/**
 * One batch, one transaction:
 *  - sp_getapplock serialises OrderId generation between concurrent orders
 *    (it only blocks other RKHVKB orders, not other writers to TblOrders),
 *  - next number = highest existing RKHVKB number + 1,
 *  - DateTime is stored in Indian Standard Time (UTC+05:30; the DB server runs in UTC),
 *  - Pincode is required (NOT NULL) in TblOrders but the form no longer asks for it: stored as ''.
 * All customer input is passed as parameters.
 */
export const INSERT_ORDER_SQL = `
SET NOCOUNT ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

DECLARE @lockResult int;
EXEC @lockResult = sp_getapplock
  @Resource = 'TblOrders.OrderId.RKHVKB', @LockMode = 'Exclusive',
  @LockOwner = 'Transaction', @LockTimeout = 15000;
IF @lockResult < 0
  THROW 50001, 'Could not lock the RKHVKB order id sequence.', 1;

DECLARE @nextNumber int = 1 + ISNULL((
  SELECT MAX(TRY_CAST(SUBSTRING(OrderId, LEN(@prefix) + 1, 50) AS int))
  FROM dbo.TblOrders
  WHERE OrderId LIKE @prefix + '%'
), 0);
DECLARE @digits varchar(20) = CAST(@nextNumber AS varchar(20));
IF LEN(@digits) < 5 SET @digits = RIGHT('00000' + @digits, 5);
DECLARE @orderId varchar(100) = @prefix + @digits;

INSERT INTO dbo.TblOrders
  (OrderId, DateTime, Name, Number, City, Pincode, Status, WebsiteSource,
   PaymentStatus, Remark, ProductName, Quantity, Price, ChannelName)
VALUES
  (@orderId, DATEADD(MINUTE, 330, GETUTCDATE()), @name, @number, @city, N'',
   'Confirm Order', @websiteSource, 'Pending', @remark, @productName, 1, @price,
   @websiteSource);

COMMIT TRANSACTION;

SELECT @orderId AS OrderId;
`;

/** Binds the order's values to the parameters INSERT_ORDER_SQL expects. */
export function bindOrder(request: sql.Request, order: NewOrder): sql.Request {
  const source = order.trafficSource.trim();
  const remark =
    source && source.toLowerCase() !== "website" ? `Website order - Source: ${source}` : "Website order";

  return request
    .input("prefix", sql.VarChar(20), ORDER_ID_PREFIX)
    .input("name", sql.NVarChar(sql.MAX), order.name)
    .input("number", sql.VarChar(50), order.phone)
    .input("city", sql.NVarChar(sql.MAX), order.city)
    .input("websiteSource", sql.VarChar(50), order.websiteSource.slice(0, 50))
    .input("remark", sql.VarChar(sql.MAX), remark.slice(0, 500))
    .input("productName", sql.VarChar(100), PRODUCT_NAME)
    .input("price", sql.Float, PRICE);
}

const globalForDb = globalThis as typeof globalThis & {
  ordersDbPool?: Promise<sql.ConnectionPool>;
};

/** One shared connection pool per server process (survives dev hot reloads). */
function getPool(): Promise<sql.ConnectionPool> {
  const connectionString = process.env.DB_CONNECTION_STRING;
  if (!connectionString) {
    return Promise.reject(new Error("DB_CONNECTION_STRING is not set"));
  }
  if (!globalForDb.ordersDbPool) {
    const pool = new sql.ConnectionPool(connectionString);
    pool.on("error", (error) => console.error("[orders] database pool error:", error));
    globalForDb.ordersDbPool = pool.connect().catch((error) => {
      globalForDb.ordersDbPool = undefined; // retry on the next order
      throw error;
    });
  }
  return globalForDb.ordersDbPool;
}

/** Inserts the order and returns its new OrderId, e.g. "RKHVKB00001". */
export async function createOrder(order: NewOrder): Promise<string> {
  const pool = await getPool();
  const result = await bindOrder(pool.request(), order).query<{ OrderId: string }>(INSERT_ORDER_SQL);
  const orderId = result.recordset?.[0]?.OrderId;
  if (!orderId) throw new Error("Order was inserted but no OrderId was returned");
  return orderId;
}
