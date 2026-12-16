
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Plan
 * 
 */
export type Plan = $Result.DefaultSelection<Prisma.$PlanPayload>
/**
 * Model PlatformSetting
 * 
 */
export type PlatformSetting = $Result.DefaultSelection<Prisma.$PlatformSettingPayload>
/**
 * Model CustomerAccount
 * 
 */
export type CustomerAccount = $Result.DefaultSelection<Prisma.$CustomerAccountPayload>
/**
 * Model Subscription
 * 
 */
export type Subscription = $Result.DefaultSelection<Prisma.$SubscriptionPayload>
/**
 * Model BillingPayment
 * 
 */
export type BillingPayment = $Result.DefaultSelection<Prisma.$BillingPaymentPayload>
/**
 * Model ProvisioningJob
 * 
 */
export type ProvisioningJob = $Result.DefaultSelection<Prisma.$ProvisioningJobPayload>
/**
 * Model DemoLead
 * 
 */
export type DemoLead = $Result.DefaultSelection<Prisma.$DemoLeadPayload>
/**
 * Model BillingAuditLog
 * 
 */
export type BillingAuditLog = $Result.DefaultSelection<Prisma.$BillingAuditLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const SubscriptionStatus: {
  TRIALING: 'TRIALING',
  PENDING_PAYMENT: 'PENDING_PAYMENT',
  PENDING_VERIFICATION: 'PENDING_VERIFICATION',
  ACTIVE: 'ACTIVE',
  GRACE_PERIOD: 'GRACE_PERIOD',
  SUSPENDED: 'SUSPENDED',
  CANCELLED: 'CANCELLED'
};

export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus]


export const BillingCycle: {
  MONTHLY: 'MONTHLY',
  ANNUAL: 'ANNUAL'
};

export type BillingCycle = (typeof BillingCycle)[keyof typeof BillingCycle]


export const PaymentMethod: {
  PAYFAST: 'PAYFAST',
  JAZZCASH: 'JAZZCASH',
  EASYPAISA: 'EASYPAISA',
  BANK_CHALLAN: 'BANK_CHALLAN'
};

export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod]


export const BillingPaymentStatus: {
  PENDING: 'PENDING',
  PENDING_VERIFICATION: 'PENDING_VERIFICATION',
  PAID: 'PAID',
  FAILED: 'FAILED',
  REJECTED: 'REJECTED'
};

export type BillingPaymentStatus = (typeof BillingPaymentStatus)[keyof typeof BillingPaymentStatus]


export const ProvisioningStatus: {
  PENDING: 'PENDING',
  SUCCEEDED: 'SUCCEEDED',
  RETRYING: 'RETRYING',
  FAILED: 'FAILED'
};

export type ProvisioningStatus = (typeof ProvisioningStatus)[keyof typeof ProvisioningStatus]

}

export type SubscriptionStatus = $Enums.SubscriptionStatus

export const SubscriptionStatus: typeof $Enums.SubscriptionStatus

export type BillingCycle = $Enums.BillingCycle

export const BillingCycle: typeof $Enums.BillingCycle

export type PaymentMethod = $Enums.PaymentMethod

export const PaymentMethod: typeof $Enums.PaymentMethod

export type BillingPaymentStatus = $Enums.BillingPaymentStatus

export const BillingPaymentStatus: typeof $Enums.BillingPaymentStatus

export type ProvisioningStatus = $Enums.ProvisioningStatus

export const ProvisioningStatus: typeof $Enums.ProvisioningStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Plans
 * const plans = await prisma.plan.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Plans
   * const plans = await prisma.plan.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.plan`: Exposes CRUD operations for the **Plan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Plans
    * const plans = await prisma.plan.findMany()
    * ```
    */
  get plan(): Prisma.PlanDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.platformSetting`: Exposes CRUD operations for the **PlatformSetting** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PlatformSettings
    * const platformSettings = await prisma.platformSetting.findMany()
    * ```
    */
  get platformSetting(): Prisma.PlatformSettingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.customerAccount`: Exposes CRUD operations for the **CustomerAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CustomerAccounts
    * const customerAccounts = await prisma.customerAccount.findMany()
    * ```
    */
  get customerAccount(): Prisma.CustomerAccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.subscription`: Exposes CRUD operations for the **Subscription** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Subscriptions
    * const subscriptions = await prisma.subscription.findMany()
    * ```
    */
  get subscription(): Prisma.SubscriptionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.billingPayment`: Exposes CRUD operations for the **BillingPayment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BillingPayments
    * const billingPayments = await prisma.billingPayment.findMany()
    * ```
    */
  get billingPayment(): Prisma.BillingPaymentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.provisioningJob`: Exposes CRUD operations for the **ProvisioningJob** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProvisioningJobs
    * const provisioningJobs = await prisma.provisioningJob.findMany()
    * ```
    */
  get provisioningJob(): Prisma.ProvisioningJobDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.demoLead`: Exposes CRUD operations for the **DemoLead** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DemoLeads
    * const demoLeads = await prisma.demoLead.findMany()
    * ```
    */
  get demoLead(): Prisma.DemoLeadDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.billingAuditLog`: Exposes CRUD operations for the **BillingAuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BillingAuditLogs
    * const billingAuditLogs = await prisma.billingAuditLog.findMany()
    * ```
    */
  get billingAuditLog(): Prisma.BillingAuditLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Plan: 'Plan',
    PlatformSetting: 'PlatformSetting',
    CustomerAccount: 'CustomerAccount',
    Subscription: 'Subscription',
    BillingPayment: 'BillingPayment',
    ProvisioningJob: 'ProvisioningJob',
    DemoLead: 'DemoLead',
    BillingAuditLog: 'BillingAuditLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "plan" | "platformSetting" | "customerAccount" | "subscription" | "billingPayment" | "provisioningJob" | "demoLead" | "billingAuditLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Plan: {
        payload: Prisma.$PlanPayload<ExtArgs>
        fields: Prisma.PlanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          findFirst: {
            args: Prisma.PlanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          findMany: {
            args: Prisma.PlanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          create: {
            args: Prisma.PlanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          createMany: {
            args: Prisma.PlanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          delete: {
            args: Prisma.PlanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          update: {
            args: Prisma.PlanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          deleteMany: {
            args: Prisma.PlanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlanUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>[]
          }
          upsert: {
            args: Prisma.PlanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlanPayload>
          }
          aggregate: {
            args: Prisma.PlanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlan>
          }
          groupBy: {
            args: Prisma.PlanGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlanGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlanCountArgs<ExtArgs>
            result: $Utils.Optional<PlanCountAggregateOutputType> | number
          }
        }
      }
      PlatformSetting: {
        payload: Prisma.$PlatformSettingPayload<ExtArgs>
        fields: Prisma.PlatformSettingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlatformSettingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlatformSettingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>
          }
          findFirst: {
            args: Prisma.PlatformSettingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlatformSettingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>
          }
          findMany: {
            args: Prisma.PlatformSettingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>[]
          }
          create: {
            args: Prisma.PlatformSettingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>
          }
          createMany: {
            args: Prisma.PlatformSettingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlatformSettingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>[]
          }
          delete: {
            args: Prisma.PlatformSettingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>
          }
          update: {
            args: Prisma.PlatformSettingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>
          }
          deleteMany: {
            args: Prisma.PlatformSettingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlatformSettingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlatformSettingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>[]
          }
          upsert: {
            args: Prisma.PlatformSettingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformSettingPayload>
          }
          aggregate: {
            args: Prisma.PlatformSettingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlatformSetting>
          }
          groupBy: {
            args: Prisma.PlatformSettingGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlatformSettingGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlatformSettingCountArgs<ExtArgs>
            result: $Utils.Optional<PlatformSettingCountAggregateOutputType> | number
          }
        }
      }
      CustomerAccount: {
        payload: Prisma.$CustomerAccountPayload<ExtArgs>
        fields: Prisma.CustomerAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CustomerAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CustomerAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>
          }
          findFirst: {
            args: Prisma.CustomerAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CustomerAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>
          }
          findMany: {
            args: Prisma.CustomerAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>[]
          }
          create: {
            args: Prisma.CustomerAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>
          }
          createMany: {
            args: Prisma.CustomerAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CustomerAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>[]
          }
          delete: {
            args: Prisma.CustomerAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>
          }
          update: {
            args: Prisma.CustomerAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>
          }
          deleteMany: {
            args: Prisma.CustomerAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CustomerAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CustomerAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>[]
          }
          upsert: {
            args: Prisma.CustomerAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerAccountPayload>
          }
          aggregate: {
            args: Prisma.CustomerAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCustomerAccount>
          }
          groupBy: {
            args: Prisma.CustomerAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<CustomerAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.CustomerAccountCountArgs<ExtArgs>
            result: $Utils.Optional<CustomerAccountCountAggregateOutputType> | number
          }
        }
      }
      Subscription: {
        payload: Prisma.$SubscriptionPayload<ExtArgs>
        fields: Prisma.SubscriptionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SubscriptionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SubscriptionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          findFirst: {
            args: Prisma.SubscriptionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SubscriptionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          findMany: {
            args: Prisma.SubscriptionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>[]
          }
          create: {
            args: Prisma.SubscriptionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          createMany: {
            args: Prisma.SubscriptionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SubscriptionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>[]
          }
          delete: {
            args: Prisma.SubscriptionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          update: {
            args: Prisma.SubscriptionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          deleteMany: {
            args: Prisma.SubscriptionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SubscriptionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SubscriptionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>[]
          }
          upsert: {
            args: Prisma.SubscriptionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SubscriptionPayload>
          }
          aggregate: {
            args: Prisma.SubscriptionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSubscription>
          }
          groupBy: {
            args: Prisma.SubscriptionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SubscriptionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SubscriptionCountArgs<ExtArgs>
            result: $Utils.Optional<SubscriptionCountAggregateOutputType> | number
          }
        }
      }
      BillingPayment: {
        payload: Prisma.$BillingPaymentPayload<ExtArgs>
        fields: Prisma.BillingPaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BillingPaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BillingPaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>
          }
          findFirst: {
            args: Prisma.BillingPaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BillingPaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>
          }
          findMany: {
            args: Prisma.BillingPaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>[]
          }
          create: {
            args: Prisma.BillingPaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>
          }
          createMany: {
            args: Prisma.BillingPaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BillingPaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>[]
          }
          delete: {
            args: Prisma.BillingPaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>
          }
          update: {
            args: Prisma.BillingPaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>
          }
          deleteMany: {
            args: Prisma.BillingPaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BillingPaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BillingPaymentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>[]
          }
          upsert: {
            args: Prisma.BillingPaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingPaymentPayload>
          }
          aggregate: {
            args: Prisma.BillingPaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBillingPayment>
          }
          groupBy: {
            args: Prisma.BillingPaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<BillingPaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.BillingPaymentCountArgs<ExtArgs>
            result: $Utils.Optional<BillingPaymentCountAggregateOutputType> | number
          }
        }
      }
      ProvisioningJob: {
        payload: Prisma.$ProvisioningJobPayload<ExtArgs>
        fields: Prisma.ProvisioningJobFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProvisioningJobFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProvisioningJobFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>
          }
          findFirst: {
            args: Prisma.ProvisioningJobFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProvisioningJobFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>
          }
          findMany: {
            args: Prisma.ProvisioningJobFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>[]
          }
          create: {
            args: Prisma.ProvisioningJobCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>
          }
          createMany: {
            args: Prisma.ProvisioningJobCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProvisioningJobCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>[]
          }
          delete: {
            args: Prisma.ProvisioningJobDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>
          }
          update: {
            args: Prisma.ProvisioningJobUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>
          }
          deleteMany: {
            args: Prisma.ProvisioningJobDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProvisioningJobUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProvisioningJobUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>[]
          }
          upsert: {
            args: Prisma.ProvisioningJobUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProvisioningJobPayload>
          }
          aggregate: {
            args: Prisma.ProvisioningJobAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProvisioningJob>
          }
          groupBy: {
            args: Prisma.ProvisioningJobGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProvisioningJobGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProvisioningJobCountArgs<ExtArgs>
            result: $Utils.Optional<ProvisioningJobCountAggregateOutputType> | number
          }
        }
      }
      DemoLead: {
        payload: Prisma.$DemoLeadPayload<ExtArgs>
        fields: Prisma.DemoLeadFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DemoLeadFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DemoLeadFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>
          }
          findFirst: {
            args: Prisma.DemoLeadFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DemoLeadFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>
          }
          findMany: {
            args: Prisma.DemoLeadFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>[]
          }
          create: {
            args: Prisma.DemoLeadCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>
          }
          createMany: {
            args: Prisma.DemoLeadCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DemoLeadCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>[]
          }
          delete: {
            args: Prisma.DemoLeadDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>
          }
          update: {
            args: Prisma.DemoLeadUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>
          }
          deleteMany: {
            args: Prisma.DemoLeadDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DemoLeadUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DemoLeadUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>[]
          }
          upsert: {
            args: Prisma.DemoLeadUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemoLeadPayload>
          }
          aggregate: {
            args: Prisma.DemoLeadAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDemoLead>
          }
          groupBy: {
            args: Prisma.DemoLeadGroupByArgs<ExtArgs>
            result: $Utils.Optional<DemoLeadGroupByOutputType>[]
          }
          count: {
            args: Prisma.DemoLeadCountArgs<ExtArgs>
            result: $Utils.Optional<DemoLeadCountAggregateOutputType> | number
          }
        }
      }
      BillingAuditLog: {
        payload: Prisma.$BillingAuditLogPayload<ExtArgs>
        fields: Prisma.BillingAuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BillingAuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BillingAuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>
          }
          findFirst: {
            args: Prisma.BillingAuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BillingAuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>
          }
          findMany: {
            args: Prisma.BillingAuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>[]
          }
          create: {
            args: Prisma.BillingAuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>
          }
          createMany: {
            args: Prisma.BillingAuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BillingAuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>[]
          }
          delete: {
            args: Prisma.BillingAuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>
          }
          update: {
            args: Prisma.BillingAuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>
          }
          deleteMany: {
            args: Prisma.BillingAuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BillingAuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BillingAuditLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>[]
          }
          upsert: {
            args: Prisma.BillingAuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BillingAuditLogPayload>
          }
          aggregate: {
            args: Prisma.BillingAuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBillingAuditLog>
          }
          groupBy: {
            args: Prisma.BillingAuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<BillingAuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.BillingAuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<BillingAuditLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    plan?: PlanOmit
    platformSetting?: PlatformSettingOmit
    customerAccount?: CustomerAccountOmit
    subscription?: SubscriptionOmit
    billingPayment?: BillingPaymentOmit
    provisioningJob?: ProvisioningJobOmit
    demoLead?: DemoLeadOmit
    billingAuditLog?: BillingAuditLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type PlanCountOutputType
   */

  export type PlanCountOutputType = {
    subscriptions: number
  }

  export type PlanCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | PlanCountOutputTypeCountSubscriptionsArgs
  }

  // Custom InputTypes
  /**
   * PlanCountOutputType without action
   */
  export type PlanCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlanCountOutputType
     */
    select?: PlanCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PlanCountOutputType without action
   */
  export type PlanCountOutputTypeCountSubscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubscriptionWhereInput
  }


  /**
   * Count Type CustomerAccountCountOutputType
   */

  export type CustomerAccountCountOutputType = {
    subscriptions: number
  }

  export type CustomerAccountCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | CustomerAccountCountOutputTypeCountSubscriptionsArgs
  }

  // Custom InputTypes
  /**
   * CustomerAccountCountOutputType without action
   */
  export type CustomerAccountCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccountCountOutputType
     */
    select?: CustomerAccountCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CustomerAccountCountOutputType without action
   */
  export type CustomerAccountCountOutputTypeCountSubscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubscriptionWhereInput
  }


  /**
   * Count Type SubscriptionCountOutputType
   */

  export type SubscriptionCountOutputType = {
    payments: number
  }

  export type SubscriptionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payments?: boolean | SubscriptionCountOutputTypeCountPaymentsArgs
  }

  // Custom InputTypes
  /**
   * SubscriptionCountOutputType without action
   */
  export type SubscriptionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SubscriptionCountOutputType
     */
    select?: SubscriptionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SubscriptionCountOutputType without action
   */
  export type SubscriptionCountOutputTypeCountPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BillingPaymentWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Plan
   */

  export type AggregatePlan = {
    _count: PlanCountAggregateOutputType | null
    _avg: PlanAvgAggregateOutputType | null
    _sum: PlanSumAggregateOutputType | null
    _min: PlanMinAggregateOutputType | null
    _max: PlanMaxAggregateOutputType | null
  }

  export type PlanAvgAggregateOutputType = {
    monthlyPricePaisa: number | null
    annualPricePaisa: number | null
    maxStudents: number | null
    maxTeachers: number | null
    maxStorageBytes: number | null
    trialDays: number | null
    sortOrder: number | null
  }

  export type PlanSumAggregateOutputType = {
    monthlyPricePaisa: number | null
    annualPricePaisa: number | null
    maxStudents: number | null
    maxTeachers: number | null
    maxStorageBytes: bigint | null
    trialDays: number | null
    sortOrder: number | null
  }

  export type PlanMinAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    nameUr: string | null
    description: string | null
    descriptionUr: string | null
    monthlyPricePaisa: number | null
    annualPricePaisa: number | null
    maxStudents: number | null
    maxTeachers: number | null
    maxStorageBytes: bigint | null
    trialDays: number | null
    isRecommended: boolean | null
    isCustomPricing: boolean | null
    isActive: boolean | null
    sortOrder: number | null
  }

  export type PlanMaxAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    nameUr: string | null
    description: string | null
    descriptionUr: string | null
    monthlyPricePaisa: number | null
    annualPricePaisa: number | null
    maxStudents: number | null
    maxTeachers: number | null
    maxStorageBytes: bigint | null
    trialDays: number | null
    isRecommended: boolean | null
    isCustomPricing: boolean | null
    isActive: boolean | null
    sortOrder: number | null
  }

  export type PlanCountAggregateOutputType = {
    id: number
    code: number
    name: number
    nameUr: number
    description: number
    descriptionUr: number
    monthlyPricePaisa: number
    annualPricePaisa: number
    maxStudents: number
    maxTeachers: number
    maxStorageBytes: number
    trialDays: number
    enabledModules: number
    isRecommended: number
    isCustomPricing: number
    isActive: number
    sortOrder: number
    _all: number
  }


  export type PlanAvgAggregateInputType = {
    monthlyPricePaisa?: true
    annualPricePaisa?: true
    maxStudents?: true
    maxTeachers?: true
    maxStorageBytes?: true
    trialDays?: true
    sortOrder?: true
  }

  export type PlanSumAggregateInputType = {
    monthlyPricePaisa?: true
    annualPricePaisa?: true
    maxStudents?: true
    maxTeachers?: true
    maxStorageBytes?: true
    trialDays?: true
    sortOrder?: true
  }

  export type PlanMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameUr?: true
    description?: true
    descriptionUr?: true
    monthlyPricePaisa?: true
    annualPricePaisa?: true
    maxStudents?: true
    maxTeachers?: true
    maxStorageBytes?: true
    trialDays?: true
    isRecommended?: true
    isCustomPricing?: true
    isActive?: true
    sortOrder?: true
  }

  export type PlanMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameUr?: true
    description?: true
    descriptionUr?: true
    monthlyPricePaisa?: true
    annualPricePaisa?: true
    maxStudents?: true
    maxTeachers?: true
    maxStorageBytes?: true
    trialDays?: true
    isRecommended?: true
    isCustomPricing?: true
    isActive?: true
    sortOrder?: true
  }

  export type PlanCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameUr?: true
    description?: true
    descriptionUr?: true
    monthlyPricePaisa?: true
    annualPricePaisa?: true
    maxStudents?: true
    maxTeachers?: true
    maxStorageBytes?: true
    trialDays?: true
    enabledModules?: true
    isRecommended?: true
    isCustomPricing?: true
    isActive?: true
    sortOrder?: true
    _all?: true
  }

  export type PlanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Plan to aggregate.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Plans
    **/
    _count?: true | PlanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PlanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PlanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlanMaxAggregateInputType
  }

  export type GetPlanAggregateType<T extends PlanAggregateArgs> = {
        [P in keyof T & keyof AggregatePlan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlan[P]>
      : GetScalarType<T[P], AggregatePlan[P]>
  }




  export type PlanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlanWhereInput
    orderBy?: PlanOrderByWithAggregationInput | PlanOrderByWithAggregationInput[]
    by: PlanScalarFieldEnum[] | PlanScalarFieldEnum
    having?: PlanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlanCountAggregateInputType | true
    _avg?: PlanAvgAggregateInputType
    _sum?: PlanSumAggregateInputType
    _min?: PlanMinAggregateInputType
    _max?: PlanMaxAggregateInputType
  }

  export type PlanGroupByOutputType = {
    id: string
    code: string
    name: string
    nameUr: string
    description: string
    descriptionUr: string
    monthlyPricePaisa: number
    annualPricePaisa: number
    maxStudents: number
    maxTeachers: number
    maxStorageBytes: bigint
    trialDays: number
    enabledModules: JsonValue
    isRecommended: boolean
    isCustomPricing: boolean
    isActive: boolean
    sortOrder: number
    _count: PlanCountAggregateOutputType | null
    _avg: PlanAvgAggregateOutputType | null
    _sum: PlanSumAggregateOutputType | null
    _min: PlanMinAggregateOutputType | null
    _max: PlanMaxAggregateOutputType | null
  }

  type GetPlanGroupByPayload<T extends PlanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlanGroupByOutputType[P]>
            : GetScalarType<T[P], PlanGroupByOutputType[P]>
        }
      >
    >


  export type PlanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameUr?: boolean
    description?: boolean
    descriptionUr?: boolean
    monthlyPricePaisa?: boolean
    annualPricePaisa?: boolean
    maxStudents?: boolean
    maxTeachers?: boolean
    maxStorageBytes?: boolean
    trialDays?: boolean
    enabledModules?: boolean
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: boolean
    subscriptions?: boolean | Plan$subscriptionsArgs<ExtArgs>
    _count?: boolean | PlanCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameUr?: boolean
    description?: boolean
    descriptionUr?: boolean
    monthlyPricePaisa?: boolean
    annualPricePaisa?: boolean
    maxStudents?: boolean
    maxTeachers?: boolean
    maxStorageBytes?: boolean
    trialDays?: boolean
    enabledModules?: boolean
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: boolean
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameUr?: boolean
    description?: boolean
    descriptionUr?: boolean
    monthlyPricePaisa?: boolean
    annualPricePaisa?: boolean
    maxStudents?: boolean
    maxTeachers?: boolean
    maxStorageBytes?: boolean
    trialDays?: boolean
    enabledModules?: boolean
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: boolean
  }, ExtArgs["result"]["plan"]>

  export type PlanSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    nameUr?: boolean
    description?: boolean
    descriptionUr?: boolean
    monthlyPricePaisa?: boolean
    annualPricePaisa?: boolean
    maxStudents?: boolean
    maxTeachers?: boolean
    maxStorageBytes?: boolean
    trialDays?: boolean
    enabledModules?: boolean
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: boolean
  }

  export type PlanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "nameUr" | "description" | "descriptionUr" | "monthlyPricePaisa" | "annualPricePaisa" | "maxStudents" | "maxTeachers" | "maxStorageBytes" | "trialDays" | "enabledModules" | "isRecommended" | "isCustomPricing" | "isActive" | "sortOrder", ExtArgs["result"]["plan"]>
  export type PlanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | Plan$subscriptionsArgs<ExtArgs>
    _count?: boolean | PlanCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PlanIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PlanIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PlanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Plan"
    objects: {
      subscriptions: Prisma.$SubscriptionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      name: string
      nameUr: string
      description: string
      descriptionUr: string
      monthlyPricePaisa: number
      annualPricePaisa: number
      maxStudents: number
      maxTeachers: number
      maxStorageBytes: bigint
      trialDays: number
      enabledModules: Prisma.JsonValue
      isRecommended: boolean
      isCustomPricing: boolean
      isActive: boolean
      sortOrder: number
    }, ExtArgs["result"]["plan"]>
    composites: {}
  }

  type PlanGetPayload<S extends boolean | null | undefined | PlanDefaultArgs> = $Result.GetResult<Prisma.$PlanPayload, S>

  type PlanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlanCountAggregateInputType | true
    }

  export interface PlanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Plan'], meta: { name: 'Plan' } }
    /**
     * Find zero or one Plan that matches the filter.
     * @param {PlanFindUniqueArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlanFindUniqueArgs>(args: SelectSubset<T, PlanFindUniqueArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Plan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlanFindUniqueOrThrowArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlanFindUniqueOrThrowArgs>(args: SelectSubset<T, PlanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindFirstArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlanFindFirstArgs>(args?: SelectSubset<T, PlanFindFirstArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindFirstOrThrowArgs} args - Arguments to find a Plan
     * @example
     * // Get one Plan
     * const plan = await prisma.plan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlanFindFirstOrThrowArgs>(args?: SelectSubset<T, PlanFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Plans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Plans
     * const plans = await prisma.plan.findMany()
     * 
     * // Get first 10 Plans
     * const plans = await prisma.plan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const planWithIdOnly = await prisma.plan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlanFindManyArgs>(args?: SelectSubset<T, PlanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Plan.
     * @param {PlanCreateArgs} args - Arguments to create a Plan.
     * @example
     * // Create one Plan
     * const Plan = await prisma.plan.create({
     *   data: {
     *     // ... data to create a Plan
     *   }
     * })
     * 
     */
    create<T extends PlanCreateArgs>(args: SelectSubset<T, PlanCreateArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Plans.
     * @param {PlanCreateManyArgs} args - Arguments to create many Plans.
     * @example
     * // Create many Plans
     * const plan = await prisma.plan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlanCreateManyArgs>(args?: SelectSubset<T, PlanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Plans and returns the data saved in the database.
     * @param {PlanCreateManyAndReturnArgs} args - Arguments to create many Plans.
     * @example
     * // Create many Plans
     * const plan = await prisma.plan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Plans and only return the `id`
     * const planWithIdOnly = await prisma.plan.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlanCreateManyAndReturnArgs>(args?: SelectSubset<T, PlanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Plan.
     * @param {PlanDeleteArgs} args - Arguments to delete one Plan.
     * @example
     * // Delete one Plan
     * const Plan = await prisma.plan.delete({
     *   where: {
     *     // ... filter to delete one Plan
     *   }
     * })
     * 
     */
    delete<T extends PlanDeleteArgs>(args: SelectSubset<T, PlanDeleteArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Plan.
     * @param {PlanUpdateArgs} args - Arguments to update one Plan.
     * @example
     * // Update one Plan
     * const plan = await prisma.plan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlanUpdateArgs>(args: SelectSubset<T, PlanUpdateArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Plans.
     * @param {PlanDeleteManyArgs} args - Arguments to filter Plans to delete.
     * @example
     * // Delete a few Plans
     * const { count } = await prisma.plan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlanDeleteManyArgs>(args?: SelectSubset<T, PlanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Plans
     * const plan = await prisma.plan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlanUpdateManyArgs>(args: SelectSubset<T, PlanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plans and returns the data updated in the database.
     * @param {PlanUpdateManyAndReturnArgs} args - Arguments to update many Plans.
     * @example
     * // Update many Plans
     * const plan = await prisma.plan.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Plans and only return the `id`
     * const planWithIdOnly = await prisma.plan.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PlanUpdateManyAndReturnArgs>(args: SelectSubset<T, PlanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Plan.
     * @param {PlanUpsertArgs} args - Arguments to update or create a Plan.
     * @example
     * // Update or create a Plan
     * const plan = await prisma.plan.upsert({
     *   create: {
     *     // ... data to create a Plan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Plan we want to update
     *   }
     * })
     */
    upsert<T extends PlanUpsertArgs>(args: SelectSubset<T, PlanUpsertArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Plans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanCountArgs} args - Arguments to filter Plans to count.
     * @example
     * // Count the number of Plans
     * const count = await prisma.plan.count({
     *   where: {
     *     // ... the filter for the Plans we want to count
     *   }
     * })
    **/
    count<T extends PlanCountArgs>(
      args?: Subset<T, PlanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Plan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PlanAggregateArgs>(args: Subset<T, PlanAggregateArgs>): Prisma.PrismaPromise<GetPlanAggregateType<T>>

    /**
     * Group by Plan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PlanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlanGroupByArgs['orderBy'] }
        : { orderBy?: PlanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PlanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Plan model
   */
  readonly fields: PlanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Plan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    subscriptions<T extends Plan$subscriptionsArgs<ExtArgs> = {}>(args?: Subset<T, Plan$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Plan model
   */
  interface PlanFieldRefs {
    readonly id: FieldRef<"Plan", 'String'>
    readonly code: FieldRef<"Plan", 'String'>
    readonly name: FieldRef<"Plan", 'String'>
    readonly nameUr: FieldRef<"Plan", 'String'>
    readonly description: FieldRef<"Plan", 'String'>
    readonly descriptionUr: FieldRef<"Plan", 'String'>
    readonly monthlyPricePaisa: FieldRef<"Plan", 'Int'>
    readonly annualPricePaisa: FieldRef<"Plan", 'Int'>
    readonly maxStudents: FieldRef<"Plan", 'Int'>
    readonly maxTeachers: FieldRef<"Plan", 'Int'>
    readonly maxStorageBytes: FieldRef<"Plan", 'BigInt'>
    readonly trialDays: FieldRef<"Plan", 'Int'>
    readonly enabledModules: FieldRef<"Plan", 'Json'>
    readonly isRecommended: FieldRef<"Plan", 'Boolean'>
    readonly isCustomPricing: FieldRef<"Plan", 'Boolean'>
    readonly isActive: FieldRef<"Plan", 'Boolean'>
    readonly sortOrder: FieldRef<"Plan", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Plan findUnique
   */
  export type PlanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan findUniqueOrThrow
   */
  export type PlanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan findFirst
   */
  export type PlanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plans.
     */
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan findFirstOrThrow
   */
  export type PlanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plan to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plans.
     */
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan findMany
   */
  export type PlanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter, which Plans to fetch.
     */
    where?: PlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plans to fetch.
     */
    orderBy?: PlanOrderByWithRelationInput | PlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Plans.
     */
    cursor?: PlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plans.
     */
    skip?: number
    distinct?: PlanScalarFieldEnum | PlanScalarFieldEnum[]
  }

  /**
   * Plan create
   */
  export type PlanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The data needed to create a Plan.
     */
    data: XOR<PlanCreateInput, PlanUncheckedCreateInput>
  }

  /**
   * Plan createMany
   */
  export type PlanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Plans.
     */
    data: PlanCreateManyInput | PlanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Plan createManyAndReturn
   */
  export type PlanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * The data used to create many Plans.
     */
    data: PlanCreateManyInput | PlanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Plan update
   */
  export type PlanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The data needed to update a Plan.
     */
    data: XOR<PlanUpdateInput, PlanUncheckedUpdateInput>
    /**
     * Choose, which Plan to update.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan updateMany
   */
  export type PlanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Plans.
     */
    data: XOR<PlanUpdateManyMutationInput, PlanUncheckedUpdateManyInput>
    /**
     * Filter which Plans to update
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to update.
     */
    limit?: number
  }

  /**
   * Plan updateManyAndReturn
   */
  export type PlanUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * The data used to update Plans.
     */
    data: XOR<PlanUpdateManyMutationInput, PlanUncheckedUpdateManyInput>
    /**
     * Filter which Plans to update
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to update.
     */
    limit?: number
  }

  /**
   * Plan upsert
   */
  export type PlanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * The filter to search for the Plan to update in case it exists.
     */
    where: PlanWhereUniqueInput
    /**
     * In case the Plan found by the `where` argument doesn't exist, create a new Plan with this data.
     */
    create: XOR<PlanCreateInput, PlanUncheckedCreateInput>
    /**
     * In case the Plan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlanUpdateInput, PlanUncheckedUpdateInput>
  }

  /**
   * Plan delete
   */
  export type PlanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
    /**
     * Filter which Plan to delete.
     */
    where: PlanWhereUniqueInput
  }

  /**
   * Plan deleteMany
   */
  export type PlanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Plans to delete
     */
    where?: PlanWhereInput
    /**
     * Limit how many Plans to delete.
     */
    limit?: number
  }

  /**
   * Plan.subscriptions
   */
  export type Plan$subscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    where?: SubscriptionWhereInput
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    cursor?: SubscriptionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * Plan without action
   */
  export type PlanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plan
     */
    select?: PlanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plan
     */
    omit?: PlanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlanInclude<ExtArgs> | null
  }


  /**
   * Model PlatformSetting
   */

  export type AggregatePlatformSetting = {
    _count: PlatformSettingCountAggregateOutputType | null
    _min: PlatformSettingMinAggregateOutputType | null
    _max: PlatformSettingMaxAggregateOutputType | null
  }

  export type PlatformSettingMinAggregateOutputType = {
    key: string | null
    updatedAt: Date | null
  }

  export type PlatformSettingMaxAggregateOutputType = {
    key: string | null
    updatedAt: Date | null
  }

  export type PlatformSettingCountAggregateOutputType = {
    key: number
    valueJson: number
    updatedAt: number
    _all: number
  }


  export type PlatformSettingMinAggregateInputType = {
    key?: true
    updatedAt?: true
  }

  export type PlatformSettingMaxAggregateInputType = {
    key?: true
    updatedAt?: true
  }

  export type PlatformSettingCountAggregateInputType = {
    key?: true
    valueJson?: true
    updatedAt?: true
    _all?: true
  }

  export type PlatformSettingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlatformSetting to aggregate.
     */
    where?: PlatformSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlatformSettings to fetch.
     */
    orderBy?: PlatformSettingOrderByWithRelationInput | PlatformSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlatformSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlatformSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlatformSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PlatformSettings
    **/
    _count?: true | PlatformSettingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlatformSettingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlatformSettingMaxAggregateInputType
  }

  export type GetPlatformSettingAggregateType<T extends PlatformSettingAggregateArgs> = {
        [P in keyof T & keyof AggregatePlatformSetting]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlatformSetting[P]>
      : GetScalarType<T[P], AggregatePlatformSetting[P]>
  }




  export type PlatformSettingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlatformSettingWhereInput
    orderBy?: PlatformSettingOrderByWithAggregationInput | PlatformSettingOrderByWithAggregationInput[]
    by: PlatformSettingScalarFieldEnum[] | PlatformSettingScalarFieldEnum
    having?: PlatformSettingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlatformSettingCountAggregateInputType | true
    _min?: PlatformSettingMinAggregateInputType
    _max?: PlatformSettingMaxAggregateInputType
  }

  export type PlatformSettingGroupByOutputType = {
    key: string
    valueJson: JsonValue
    updatedAt: Date
    _count: PlatformSettingCountAggregateOutputType | null
    _min: PlatformSettingMinAggregateOutputType | null
    _max: PlatformSettingMaxAggregateOutputType | null
  }

  type GetPlatformSettingGroupByPayload<T extends PlatformSettingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlatformSettingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlatformSettingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlatformSettingGroupByOutputType[P]>
            : GetScalarType<T[P], PlatformSettingGroupByOutputType[P]>
        }
      >
    >


  export type PlatformSettingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    valueJson?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["platformSetting"]>

  export type PlatformSettingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    valueJson?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["platformSetting"]>

  export type PlatformSettingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    key?: boolean
    valueJson?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["platformSetting"]>

  export type PlatformSettingSelectScalar = {
    key?: boolean
    valueJson?: boolean
    updatedAt?: boolean
  }

  export type PlatformSettingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"key" | "valueJson" | "updatedAt", ExtArgs["result"]["platformSetting"]>

  export type $PlatformSettingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PlatformSetting"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      key: string
      valueJson: Prisma.JsonValue
      updatedAt: Date
    }, ExtArgs["result"]["platformSetting"]>
    composites: {}
  }

  type PlatformSettingGetPayload<S extends boolean | null | undefined | PlatformSettingDefaultArgs> = $Result.GetResult<Prisma.$PlatformSettingPayload, S>

  type PlatformSettingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlatformSettingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlatformSettingCountAggregateInputType | true
    }

  export interface PlatformSettingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PlatformSetting'], meta: { name: 'PlatformSetting' } }
    /**
     * Find zero or one PlatformSetting that matches the filter.
     * @param {PlatformSettingFindUniqueArgs} args - Arguments to find a PlatformSetting
     * @example
     * // Get one PlatformSetting
     * const platformSetting = await prisma.platformSetting.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlatformSettingFindUniqueArgs>(args: SelectSubset<T, PlatformSettingFindUniqueArgs<ExtArgs>>): Prisma__PlatformSettingClient<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PlatformSetting that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlatformSettingFindUniqueOrThrowArgs} args - Arguments to find a PlatformSetting
     * @example
     * // Get one PlatformSetting
     * const platformSetting = await prisma.platformSetting.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlatformSettingFindUniqueOrThrowArgs>(args: SelectSubset<T, PlatformSettingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlatformSettingClient<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PlatformSetting that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformSettingFindFirstArgs} args - Arguments to find a PlatformSetting
     * @example
     * // Get one PlatformSetting
     * const platformSetting = await prisma.platformSetting.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlatformSettingFindFirstArgs>(args?: SelectSubset<T, PlatformSettingFindFirstArgs<ExtArgs>>): Prisma__PlatformSettingClient<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PlatformSetting that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformSettingFindFirstOrThrowArgs} args - Arguments to find a PlatformSetting
     * @example
     * // Get one PlatformSetting
     * const platformSetting = await prisma.platformSetting.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlatformSettingFindFirstOrThrowArgs>(args?: SelectSubset<T, PlatformSettingFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlatformSettingClient<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PlatformSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformSettingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PlatformSettings
     * const platformSettings = await prisma.platformSetting.findMany()
     * 
     * // Get first 10 PlatformSettings
     * const platformSettings = await prisma.platformSetting.findMany({ take: 10 })
     * 
     * // Only select the `key`
     * const platformSettingWithKeyOnly = await prisma.platformSetting.findMany({ select: { key: true } })
     * 
     */
    findMany<T extends PlatformSettingFindManyArgs>(args?: SelectSubset<T, PlatformSettingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PlatformSetting.
     * @param {PlatformSettingCreateArgs} args - Arguments to create a PlatformSetting.
     * @example
     * // Create one PlatformSetting
     * const PlatformSetting = await prisma.platformSetting.create({
     *   data: {
     *     // ... data to create a PlatformSetting
     *   }
     * })
     * 
     */
    create<T extends PlatformSettingCreateArgs>(args: SelectSubset<T, PlatformSettingCreateArgs<ExtArgs>>): Prisma__PlatformSettingClient<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PlatformSettings.
     * @param {PlatformSettingCreateManyArgs} args - Arguments to create many PlatformSettings.
     * @example
     * // Create many PlatformSettings
     * const platformSetting = await prisma.platformSetting.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlatformSettingCreateManyArgs>(args?: SelectSubset<T, PlatformSettingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PlatformSettings and returns the data saved in the database.
     * @param {PlatformSettingCreateManyAndReturnArgs} args - Arguments to create many PlatformSettings.
     * @example
     * // Create many PlatformSettings
     * const platformSetting = await prisma.platformSetting.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PlatformSettings and only return the `key`
     * const platformSettingWithKeyOnly = await prisma.platformSetting.createManyAndReturn({
     *   select: { key: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlatformSettingCreateManyAndReturnArgs>(args?: SelectSubset<T, PlatformSettingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PlatformSetting.
     * @param {PlatformSettingDeleteArgs} args - Arguments to delete one PlatformSetting.
     * @example
     * // Delete one PlatformSetting
     * const PlatformSetting = await prisma.platformSetting.delete({
     *   where: {
     *     // ... filter to delete one PlatformSetting
     *   }
     * })
     * 
     */
    delete<T extends PlatformSettingDeleteArgs>(args: SelectSubset<T, PlatformSettingDeleteArgs<ExtArgs>>): Prisma__PlatformSettingClient<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PlatformSetting.
     * @param {PlatformSettingUpdateArgs} args - Arguments to update one PlatformSetting.
     * @example
     * // Update one PlatformSetting
     * const platformSetting = await prisma.platformSetting.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlatformSettingUpdateArgs>(args: SelectSubset<T, PlatformSettingUpdateArgs<ExtArgs>>): Prisma__PlatformSettingClient<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PlatformSettings.
     * @param {PlatformSettingDeleteManyArgs} args - Arguments to filter PlatformSettings to delete.
     * @example
     * // Delete a few PlatformSettings
     * const { count } = await prisma.platformSetting.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlatformSettingDeleteManyArgs>(args?: SelectSubset<T, PlatformSettingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlatformSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformSettingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PlatformSettings
     * const platformSetting = await prisma.platformSetting.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlatformSettingUpdateManyArgs>(args: SelectSubset<T, PlatformSettingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlatformSettings and returns the data updated in the database.
     * @param {PlatformSettingUpdateManyAndReturnArgs} args - Arguments to update many PlatformSettings.
     * @example
     * // Update many PlatformSettings
     * const platformSetting = await prisma.platformSetting.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PlatformSettings and only return the `key`
     * const platformSettingWithKeyOnly = await prisma.platformSetting.updateManyAndReturn({
     *   select: { key: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PlatformSettingUpdateManyAndReturnArgs>(args: SelectSubset<T, PlatformSettingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PlatformSetting.
     * @param {PlatformSettingUpsertArgs} args - Arguments to update or create a PlatformSetting.
     * @example
     * // Update or create a PlatformSetting
     * const platformSetting = await prisma.platformSetting.upsert({
     *   create: {
     *     // ... data to create a PlatformSetting
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PlatformSetting we want to update
     *   }
     * })
     */
    upsert<T extends PlatformSettingUpsertArgs>(args: SelectSubset<T, PlatformSettingUpsertArgs<ExtArgs>>): Prisma__PlatformSettingClient<$Result.GetResult<Prisma.$PlatformSettingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PlatformSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformSettingCountArgs} args - Arguments to filter PlatformSettings to count.
     * @example
     * // Count the number of PlatformSettings
     * const count = await prisma.platformSetting.count({
     *   where: {
     *     // ... the filter for the PlatformSettings we want to count
     *   }
     * })
    **/
    count<T extends PlatformSettingCountArgs>(
      args?: Subset<T, PlatformSettingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlatformSettingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PlatformSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformSettingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PlatformSettingAggregateArgs>(args: Subset<T, PlatformSettingAggregateArgs>): Prisma.PrismaPromise<GetPlatformSettingAggregateType<T>>

    /**
     * Group by PlatformSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformSettingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PlatformSettingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlatformSettingGroupByArgs['orderBy'] }
        : { orderBy?: PlatformSettingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PlatformSettingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlatformSettingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PlatformSetting model
   */
  readonly fields: PlatformSettingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PlatformSetting.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlatformSettingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PlatformSetting model
   */
  interface PlatformSettingFieldRefs {
    readonly key: FieldRef<"PlatformSetting", 'String'>
    readonly valueJson: FieldRef<"PlatformSetting", 'Json'>
    readonly updatedAt: FieldRef<"PlatformSetting", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PlatformSetting findUnique
   */
  export type PlatformSettingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * Filter, which PlatformSetting to fetch.
     */
    where: PlatformSettingWhereUniqueInput
  }

  /**
   * PlatformSetting findUniqueOrThrow
   */
  export type PlatformSettingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * Filter, which PlatformSetting to fetch.
     */
    where: PlatformSettingWhereUniqueInput
  }

  /**
   * PlatformSetting findFirst
   */
  export type PlatformSettingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * Filter, which PlatformSetting to fetch.
     */
    where?: PlatformSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlatformSettings to fetch.
     */
    orderBy?: PlatformSettingOrderByWithRelationInput | PlatformSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlatformSettings.
     */
    cursor?: PlatformSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlatformSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlatformSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlatformSettings.
     */
    distinct?: PlatformSettingScalarFieldEnum | PlatformSettingScalarFieldEnum[]
  }

  /**
   * PlatformSetting findFirstOrThrow
   */
  export type PlatformSettingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * Filter, which PlatformSetting to fetch.
     */
    where?: PlatformSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlatformSettings to fetch.
     */
    orderBy?: PlatformSettingOrderByWithRelationInput | PlatformSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlatformSettings.
     */
    cursor?: PlatformSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlatformSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlatformSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlatformSettings.
     */
    distinct?: PlatformSettingScalarFieldEnum | PlatformSettingScalarFieldEnum[]
  }

  /**
   * PlatformSetting findMany
   */
  export type PlatformSettingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * Filter, which PlatformSettings to fetch.
     */
    where?: PlatformSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlatformSettings to fetch.
     */
    orderBy?: PlatformSettingOrderByWithRelationInput | PlatformSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PlatformSettings.
     */
    cursor?: PlatformSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlatformSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlatformSettings.
     */
    skip?: number
    distinct?: PlatformSettingScalarFieldEnum | PlatformSettingScalarFieldEnum[]
  }

  /**
   * PlatformSetting create
   */
  export type PlatformSettingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * The data needed to create a PlatformSetting.
     */
    data: XOR<PlatformSettingCreateInput, PlatformSettingUncheckedCreateInput>
  }

  /**
   * PlatformSetting createMany
   */
  export type PlatformSettingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PlatformSettings.
     */
    data: PlatformSettingCreateManyInput | PlatformSettingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PlatformSetting createManyAndReturn
   */
  export type PlatformSettingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * The data used to create many PlatformSettings.
     */
    data: PlatformSettingCreateManyInput | PlatformSettingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PlatformSetting update
   */
  export type PlatformSettingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * The data needed to update a PlatformSetting.
     */
    data: XOR<PlatformSettingUpdateInput, PlatformSettingUncheckedUpdateInput>
    /**
     * Choose, which PlatformSetting to update.
     */
    where: PlatformSettingWhereUniqueInput
  }

  /**
   * PlatformSetting updateMany
   */
  export type PlatformSettingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PlatformSettings.
     */
    data: XOR<PlatformSettingUpdateManyMutationInput, PlatformSettingUncheckedUpdateManyInput>
    /**
     * Filter which PlatformSettings to update
     */
    where?: PlatformSettingWhereInput
    /**
     * Limit how many PlatformSettings to update.
     */
    limit?: number
  }

  /**
   * PlatformSetting updateManyAndReturn
   */
  export type PlatformSettingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * The data used to update PlatformSettings.
     */
    data: XOR<PlatformSettingUpdateManyMutationInput, PlatformSettingUncheckedUpdateManyInput>
    /**
     * Filter which PlatformSettings to update
     */
    where?: PlatformSettingWhereInput
    /**
     * Limit how many PlatformSettings to update.
     */
    limit?: number
  }

  /**
   * PlatformSetting upsert
   */
  export type PlatformSettingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * The filter to search for the PlatformSetting to update in case it exists.
     */
    where: PlatformSettingWhereUniqueInput
    /**
     * In case the PlatformSetting found by the `where` argument doesn't exist, create a new PlatformSetting with this data.
     */
    create: XOR<PlatformSettingCreateInput, PlatformSettingUncheckedCreateInput>
    /**
     * In case the PlatformSetting was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlatformSettingUpdateInput, PlatformSettingUncheckedUpdateInput>
  }

  /**
   * PlatformSetting delete
   */
  export type PlatformSettingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
    /**
     * Filter which PlatformSetting to delete.
     */
    where: PlatformSettingWhereUniqueInput
  }

  /**
   * PlatformSetting deleteMany
   */
  export type PlatformSettingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlatformSettings to delete
     */
    where?: PlatformSettingWhereInput
    /**
     * Limit how many PlatformSettings to delete.
     */
    limit?: number
  }

  /**
   * PlatformSetting without action
   */
  export type PlatformSettingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformSetting
     */
    select?: PlatformSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlatformSetting
     */
    omit?: PlatformSettingOmit<ExtArgs> | null
  }


  /**
   * Model CustomerAccount
   */

  export type AggregateCustomerAccount = {
    _count: CustomerAccountCountAggregateOutputType | null
    _min: CustomerAccountMinAggregateOutputType | null
    _max: CustomerAccountMaxAggregateOutputType | null
  }

  export type CustomerAccountMinAggregateOutputType = {
    id: string | null
    email: string | null
    fullName: string | null
    phone: string | null
    institutionName: string | null
    slug: string | null
    academicMode: string | null
    defaultLocale: string | null
    createdAt: Date | null
  }

  export type CustomerAccountMaxAggregateOutputType = {
    id: string | null
    email: string | null
    fullName: string | null
    phone: string | null
    institutionName: string | null
    slug: string | null
    academicMode: string | null
    defaultLocale: string | null
    createdAt: Date | null
  }

  export type CustomerAccountCountAggregateOutputType = {
    id: number
    email: number
    fullName: number
    phone: number
    institutionName: number
    slug: number
    academicMode: number
    defaultLocale: number
    createdAt: number
    _all: number
  }


  export type CustomerAccountMinAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    phone?: true
    institutionName?: true
    slug?: true
    academicMode?: true
    defaultLocale?: true
    createdAt?: true
  }

  export type CustomerAccountMaxAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    phone?: true
    institutionName?: true
    slug?: true
    academicMode?: true
    defaultLocale?: true
    createdAt?: true
  }

  export type CustomerAccountCountAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    phone?: true
    institutionName?: true
    slug?: true
    academicMode?: true
    defaultLocale?: true
    createdAt?: true
    _all?: true
  }

  export type CustomerAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CustomerAccount to aggregate.
     */
    where?: CustomerAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CustomerAccounts to fetch.
     */
    orderBy?: CustomerAccountOrderByWithRelationInput | CustomerAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CustomerAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CustomerAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CustomerAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CustomerAccounts
    **/
    _count?: true | CustomerAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CustomerAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CustomerAccountMaxAggregateInputType
  }

  export type GetCustomerAccountAggregateType<T extends CustomerAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateCustomerAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCustomerAccount[P]>
      : GetScalarType<T[P], AggregateCustomerAccount[P]>
  }




  export type CustomerAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CustomerAccountWhereInput
    orderBy?: CustomerAccountOrderByWithAggregationInput | CustomerAccountOrderByWithAggregationInput[]
    by: CustomerAccountScalarFieldEnum[] | CustomerAccountScalarFieldEnum
    having?: CustomerAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CustomerAccountCountAggregateInputType | true
    _min?: CustomerAccountMinAggregateInputType
    _max?: CustomerAccountMaxAggregateInputType
  }

  export type CustomerAccountGroupByOutputType = {
    id: string
    email: string
    fullName: string
    phone: string | null
    institutionName: string
    slug: string
    academicMode: string
    defaultLocale: string
    createdAt: Date
    _count: CustomerAccountCountAggregateOutputType | null
    _min: CustomerAccountMinAggregateOutputType | null
    _max: CustomerAccountMaxAggregateOutputType | null
  }

  type GetCustomerAccountGroupByPayload<T extends CustomerAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CustomerAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CustomerAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CustomerAccountGroupByOutputType[P]>
            : GetScalarType<T[P], CustomerAccountGroupByOutputType[P]>
        }
      >
    >


  export type CustomerAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    institutionName?: boolean
    slug?: boolean
    academicMode?: boolean
    defaultLocale?: boolean
    createdAt?: boolean
    subscriptions?: boolean | CustomerAccount$subscriptionsArgs<ExtArgs>
    _count?: boolean | CustomerAccountCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customerAccount"]>

  export type CustomerAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    institutionName?: boolean
    slug?: boolean
    academicMode?: boolean
    defaultLocale?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["customerAccount"]>

  export type CustomerAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    institutionName?: boolean
    slug?: boolean
    academicMode?: boolean
    defaultLocale?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["customerAccount"]>

  export type CustomerAccountSelectScalar = {
    id?: boolean
    email?: boolean
    fullName?: boolean
    phone?: boolean
    institutionName?: boolean
    slug?: boolean
    academicMode?: boolean
    defaultLocale?: boolean
    createdAt?: boolean
  }

  export type CustomerAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "fullName" | "phone" | "institutionName" | "slug" | "academicMode" | "defaultLocale" | "createdAt", ExtArgs["result"]["customerAccount"]>
  export type CustomerAccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | CustomerAccount$subscriptionsArgs<ExtArgs>
    _count?: boolean | CustomerAccountCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CustomerAccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CustomerAccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CustomerAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CustomerAccount"
    objects: {
      subscriptions: Prisma.$SubscriptionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      fullName: string
      phone: string | null
      institutionName: string
      slug: string
      academicMode: string
      defaultLocale: string
      createdAt: Date
    }, ExtArgs["result"]["customerAccount"]>
    composites: {}
  }

  type CustomerAccountGetPayload<S extends boolean | null | undefined | CustomerAccountDefaultArgs> = $Result.GetResult<Prisma.$CustomerAccountPayload, S>

  type CustomerAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CustomerAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CustomerAccountCountAggregateInputType | true
    }

  export interface CustomerAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CustomerAccount'], meta: { name: 'CustomerAccount' } }
    /**
     * Find zero or one CustomerAccount that matches the filter.
     * @param {CustomerAccountFindUniqueArgs} args - Arguments to find a CustomerAccount
     * @example
     * // Get one CustomerAccount
     * const customerAccount = await prisma.customerAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CustomerAccountFindUniqueArgs>(args: SelectSubset<T, CustomerAccountFindUniqueArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CustomerAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CustomerAccountFindUniqueOrThrowArgs} args - Arguments to find a CustomerAccount
     * @example
     * // Get one CustomerAccount
     * const customerAccount = await prisma.customerAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CustomerAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, CustomerAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CustomerAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAccountFindFirstArgs} args - Arguments to find a CustomerAccount
     * @example
     * // Get one CustomerAccount
     * const customerAccount = await prisma.customerAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CustomerAccountFindFirstArgs>(args?: SelectSubset<T, CustomerAccountFindFirstArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CustomerAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAccountFindFirstOrThrowArgs} args - Arguments to find a CustomerAccount
     * @example
     * // Get one CustomerAccount
     * const customerAccount = await prisma.customerAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CustomerAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, CustomerAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CustomerAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CustomerAccounts
     * const customerAccounts = await prisma.customerAccount.findMany()
     * 
     * // Get first 10 CustomerAccounts
     * const customerAccounts = await prisma.customerAccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const customerAccountWithIdOnly = await prisma.customerAccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CustomerAccountFindManyArgs>(args?: SelectSubset<T, CustomerAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CustomerAccount.
     * @param {CustomerAccountCreateArgs} args - Arguments to create a CustomerAccount.
     * @example
     * // Create one CustomerAccount
     * const CustomerAccount = await prisma.customerAccount.create({
     *   data: {
     *     // ... data to create a CustomerAccount
     *   }
     * })
     * 
     */
    create<T extends CustomerAccountCreateArgs>(args: SelectSubset<T, CustomerAccountCreateArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CustomerAccounts.
     * @param {CustomerAccountCreateManyArgs} args - Arguments to create many CustomerAccounts.
     * @example
     * // Create many CustomerAccounts
     * const customerAccount = await prisma.customerAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CustomerAccountCreateManyArgs>(args?: SelectSubset<T, CustomerAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CustomerAccounts and returns the data saved in the database.
     * @param {CustomerAccountCreateManyAndReturnArgs} args - Arguments to create many CustomerAccounts.
     * @example
     * // Create many CustomerAccounts
     * const customerAccount = await prisma.customerAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CustomerAccounts and only return the `id`
     * const customerAccountWithIdOnly = await prisma.customerAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CustomerAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, CustomerAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CustomerAccount.
     * @param {CustomerAccountDeleteArgs} args - Arguments to delete one CustomerAccount.
     * @example
     * // Delete one CustomerAccount
     * const CustomerAccount = await prisma.customerAccount.delete({
     *   where: {
     *     // ... filter to delete one CustomerAccount
     *   }
     * })
     * 
     */
    delete<T extends CustomerAccountDeleteArgs>(args: SelectSubset<T, CustomerAccountDeleteArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CustomerAccount.
     * @param {CustomerAccountUpdateArgs} args - Arguments to update one CustomerAccount.
     * @example
     * // Update one CustomerAccount
     * const customerAccount = await prisma.customerAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CustomerAccountUpdateArgs>(args: SelectSubset<T, CustomerAccountUpdateArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CustomerAccounts.
     * @param {CustomerAccountDeleteManyArgs} args - Arguments to filter CustomerAccounts to delete.
     * @example
     * // Delete a few CustomerAccounts
     * const { count } = await prisma.customerAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CustomerAccountDeleteManyArgs>(args?: SelectSubset<T, CustomerAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CustomerAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CustomerAccounts
     * const customerAccount = await prisma.customerAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CustomerAccountUpdateManyArgs>(args: SelectSubset<T, CustomerAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CustomerAccounts and returns the data updated in the database.
     * @param {CustomerAccountUpdateManyAndReturnArgs} args - Arguments to update many CustomerAccounts.
     * @example
     * // Update many CustomerAccounts
     * const customerAccount = await prisma.customerAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CustomerAccounts and only return the `id`
     * const customerAccountWithIdOnly = await prisma.customerAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CustomerAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, CustomerAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CustomerAccount.
     * @param {CustomerAccountUpsertArgs} args - Arguments to update or create a CustomerAccount.
     * @example
     * // Update or create a CustomerAccount
     * const customerAccount = await prisma.customerAccount.upsert({
     *   create: {
     *     // ... data to create a CustomerAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CustomerAccount we want to update
     *   }
     * })
     */
    upsert<T extends CustomerAccountUpsertArgs>(args: SelectSubset<T, CustomerAccountUpsertArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CustomerAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAccountCountArgs} args - Arguments to filter CustomerAccounts to count.
     * @example
     * // Count the number of CustomerAccounts
     * const count = await prisma.customerAccount.count({
     *   where: {
     *     // ... the filter for the CustomerAccounts we want to count
     *   }
     * })
    **/
    count<T extends CustomerAccountCountArgs>(
      args?: Subset<T, CustomerAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CustomerAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CustomerAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CustomerAccountAggregateArgs>(args: Subset<T, CustomerAccountAggregateArgs>): Prisma.PrismaPromise<GetCustomerAccountAggregateType<T>>

    /**
     * Group by CustomerAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CustomerAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CustomerAccountGroupByArgs['orderBy'] }
        : { orderBy?: CustomerAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CustomerAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomerAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CustomerAccount model
   */
  readonly fields: CustomerAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CustomerAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CustomerAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    subscriptions<T extends CustomerAccount$subscriptionsArgs<ExtArgs> = {}>(args?: Subset<T, CustomerAccount$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CustomerAccount model
   */
  interface CustomerAccountFieldRefs {
    readonly id: FieldRef<"CustomerAccount", 'String'>
    readonly email: FieldRef<"CustomerAccount", 'String'>
    readonly fullName: FieldRef<"CustomerAccount", 'String'>
    readonly phone: FieldRef<"CustomerAccount", 'String'>
    readonly institutionName: FieldRef<"CustomerAccount", 'String'>
    readonly slug: FieldRef<"CustomerAccount", 'String'>
    readonly academicMode: FieldRef<"CustomerAccount", 'String'>
    readonly defaultLocale: FieldRef<"CustomerAccount", 'String'>
    readonly createdAt: FieldRef<"CustomerAccount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CustomerAccount findUnique
   */
  export type CustomerAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * Filter, which CustomerAccount to fetch.
     */
    where: CustomerAccountWhereUniqueInput
  }

  /**
   * CustomerAccount findUniqueOrThrow
   */
  export type CustomerAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * Filter, which CustomerAccount to fetch.
     */
    where: CustomerAccountWhereUniqueInput
  }

  /**
   * CustomerAccount findFirst
   */
  export type CustomerAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * Filter, which CustomerAccount to fetch.
     */
    where?: CustomerAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CustomerAccounts to fetch.
     */
    orderBy?: CustomerAccountOrderByWithRelationInput | CustomerAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CustomerAccounts.
     */
    cursor?: CustomerAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CustomerAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CustomerAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CustomerAccounts.
     */
    distinct?: CustomerAccountScalarFieldEnum | CustomerAccountScalarFieldEnum[]
  }

  /**
   * CustomerAccount findFirstOrThrow
   */
  export type CustomerAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * Filter, which CustomerAccount to fetch.
     */
    where?: CustomerAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CustomerAccounts to fetch.
     */
    orderBy?: CustomerAccountOrderByWithRelationInput | CustomerAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CustomerAccounts.
     */
    cursor?: CustomerAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CustomerAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CustomerAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CustomerAccounts.
     */
    distinct?: CustomerAccountScalarFieldEnum | CustomerAccountScalarFieldEnum[]
  }

  /**
   * CustomerAccount findMany
   */
  export type CustomerAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * Filter, which CustomerAccounts to fetch.
     */
    where?: CustomerAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CustomerAccounts to fetch.
     */
    orderBy?: CustomerAccountOrderByWithRelationInput | CustomerAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CustomerAccounts.
     */
    cursor?: CustomerAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CustomerAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CustomerAccounts.
     */
    skip?: number
    distinct?: CustomerAccountScalarFieldEnum | CustomerAccountScalarFieldEnum[]
  }

  /**
   * CustomerAccount create
   */
  export type CustomerAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * The data needed to create a CustomerAccount.
     */
    data: XOR<CustomerAccountCreateInput, CustomerAccountUncheckedCreateInput>
  }

  /**
   * CustomerAccount createMany
   */
  export type CustomerAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CustomerAccounts.
     */
    data: CustomerAccountCreateManyInput | CustomerAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CustomerAccount createManyAndReturn
   */
  export type CustomerAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * The data used to create many CustomerAccounts.
     */
    data: CustomerAccountCreateManyInput | CustomerAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CustomerAccount update
   */
  export type CustomerAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * The data needed to update a CustomerAccount.
     */
    data: XOR<CustomerAccountUpdateInput, CustomerAccountUncheckedUpdateInput>
    /**
     * Choose, which CustomerAccount to update.
     */
    where: CustomerAccountWhereUniqueInput
  }

  /**
   * CustomerAccount updateMany
   */
  export type CustomerAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CustomerAccounts.
     */
    data: XOR<CustomerAccountUpdateManyMutationInput, CustomerAccountUncheckedUpdateManyInput>
    /**
     * Filter which CustomerAccounts to update
     */
    where?: CustomerAccountWhereInput
    /**
     * Limit how many CustomerAccounts to update.
     */
    limit?: number
  }

  /**
   * CustomerAccount updateManyAndReturn
   */
  export type CustomerAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * The data used to update CustomerAccounts.
     */
    data: XOR<CustomerAccountUpdateManyMutationInput, CustomerAccountUncheckedUpdateManyInput>
    /**
     * Filter which CustomerAccounts to update
     */
    where?: CustomerAccountWhereInput
    /**
     * Limit how many CustomerAccounts to update.
     */
    limit?: number
  }

  /**
   * CustomerAccount upsert
   */
  export type CustomerAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * The filter to search for the CustomerAccount to update in case it exists.
     */
    where: CustomerAccountWhereUniqueInput
    /**
     * In case the CustomerAccount found by the `where` argument doesn't exist, create a new CustomerAccount with this data.
     */
    create: XOR<CustomerAccountCreateInput, CustomerAccountUncheckedCreateInput>
    /**
     * In case the CustomerAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CustomerAccountUpdateInput, CustomerAccountUncheckedUpdateInput>
  }

  /**
   * CustomerAccount delete
   */
  export type CustomerAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
    /**
     * Filter which CustomerAccount to delete.
     */
    where: CustomerAccountWhereUniqueInput
  }

  /**
   * CustomerAccount deleteMany
   */
  export type CustomerAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CustomerAccounts to delete
     */
    where?: CustomerAccountWhereInput
    /**
     * Limit how many CustomerAccounts to delete.
     */
    limit?: number
  }

  /**
   * CustomerAccount.subscriptions
   */
  export type CustomerAccount$subscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    where?: SubscriptionWhereInput
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    cursor?: SubscriptionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * CustomerAccount without action
   */
  export type CustomerAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerAccount
     */
    select?: CustomerAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CustomerAccount
     */
    omit?: CustomerAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerAccountInclude<ExtArgs> | null
  }


  /**
   * Model Subscription
   */

  export type AggregateSubscription = {
    _count: SubscriptionCountAggregateOutputType | null
    _min: SubscriptionMinAggregateOutputType | null
    _max: SubscriptionMaxAggregateOutputType | null
  }

  export type SubscriptionMinAggregateOutputType = {
    id: string | null
    customerId: string | null
    planId: string | null
    tenantId: string | null
    status: $Enums.SubscriptionStatus | null
    billingCycle: $Enums.BillingCycle | null
    trialEndsAt: Date | null
    currentPeriodEnd: Date | null
    acceptedTermsAt: Date | null
    portalUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubscriptionMaxAggregateOutputType = {
    id: string | null
    customerId: string | null
    planId: string | null
    tenantId: string | null
    status: $Enums.SubscriptionStatus | null
    billingCycle: $Enums.BillingCycle | null
    trialEndsAt: Date | null
    currentPeriodEnd: Date | null
    acceptedTermsAt: Date | null
    portalUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubscriptionCountAggregateOutputType = {
    id: number
    customerId: number
    planId: number
    tenantId: number
    status: number
    billingCycle: number
    trialEndsAt: number
    currentPeriodEnd: number
    acceptedTermsAt: number
    portalUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SubscriptionMinAggregateInputType = {
    id?: true
    customerId?: true
    planId?: true
    tenantId?: true
    status?: true
    billingCycle?: true
    trialEndsAt?: true
    currentPeriodEnd?: true
    acceptedTermsAt?: true
    portalUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubscriptionMaxAggregateInputType = {
    id?: true
    customerId?: true
    planId?: true
    tenantId?: true
    status?: true
    billingCycle?: true
    trialEndsAt?: true
    currentPeriodEnd?: true
    acceptedTermsAt?: true
    portalUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubscriptionCountAggregateInputType = {
    id?: true
    customerId?: true
    planId?: true
    tenantId?: true
    status?: true
    billingCycle?: true
    trialEndsAt?: true
    currentPeriodEnd?: true
    acceptedTermsAt?: true
    portalUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SubscriptionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Subscription to aggregate.
     */
    where?: SubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Subscriptions to fetch.
     */
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Subscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Subscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Subscriptions
    **/
    _count?: true | SubscriptionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SubscriptionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SubscriptionMaxAggregateInputType
  }

  export type GetSubscriptionAggregateType<T extends SubscriptionAggregateArgs> = {
        [P in keyof T & keyof AggregateSubscription]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSubscription[P]>
      : GetScalarType<T[P], AggregateSubscription[P]>
  }




  export type SubscriptionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubscriptionWhereInput
    orderBy?: SubscriptionOrderByWithAggregationInput | SubscriptionOrderByWithAggregationInput[]
    by: SubscriptionScalarFieldEnum[] | SubscriptionScalarFieldEnum
    having?: SubscriptionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SubscriptionCountAggregateInputType | true
    _min?: SubscriptionMinAggregateInputType
    _max?: SubscriptionMaxAggregateInputType
  }

  export type SubscriptionGroupByOutputType = {
    id: string
    customerId: string
    planId: string
    tenantId: string | null
    status: $Enums.SubscriptionStatus
    billingCycle: $Enums.BillingCycle
    trialEndsAt: Date | null
    currentPeriodEnd: Date | null
    acceptedTermsAt: Date
    portalUrl: string | null
    createdAt: Date
    updatedAt: Date
    _count: SubscriptionCountAggregateOutputType | null
    _min: SubscriptionMinAggregateOutputType | null
    _max: SubscriptionMaxAggregateOutputType | null
  }

  type GetSubscriptionGroupByPayload<T extends SubscriptionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SubscriptionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SubscriptionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SubscriptionGroupByOutputType[P]>
            : GetScalarType<T[P], SubscriptionGroupByOutputType[P]>
        }
      >
    >


  export type SubscriptionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerId?: boolean
    planId?: boolean
    tenantId?: boolean
    status?: boolean
    billingCycle?: boolean
    trialEndsAt?: boolean
    currentPeriodEnd?: boolean
    acceptedTermsAt?: boolean
    portalUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    customer?: boolean | CustomerAccountDefaultArgs<ExtArgs>
    plan?: boolean | PlanDefaultArgs<ExtArgs>
    payments?: boolean | Subscription$paymentsArgs<ExtArgs>
    provisioningJob?: boolean | Subscription$provisioningJobArgs<ExtArgs>
    _count?: boolean | SubscriptionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subscription"]>

  export type SubscriptionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerId?: boolean
    planId?: boolean
    tenantId?: boolean
    status?: boolean
    billingCycle?: boolean
    trialEndsAt?: boolean
    currentPeriodEnd?: boolean
    acceptedTermsAt?: boolean
    portalUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    customer?: boolean | CustomerAccountDefaultArgs<ExtArgs>
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subscription"]>

  export type SubscriptionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerId?: boolean
    planId?: boolean
    tenantId?: boolean
    status?: boolean
    billingCycle?: boolean
    trialEndsAt?: boolean
    currentPeriodEnd?: boolean
    acceptedTermsAt?: boolean
    portalUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    customer?: boolean | CustomerAccountDefaultArgs<ExtArgs>
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subscription"]>

  export type SubscriptionSelectScalar = {
    id?: boolean
    customerId?: boolean
    planId?: boolean
    tenantId?: boolean
    status?: boolean
    billingCycle?: boolean
    trialEndsAt?: boolean
    currentPeriodEnd?: boolean
    acceptedTermsAt?: boolean
    portalUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SubscriptionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "customerId" | "planId" | "tenantId" | "status" | "billingCycle" | "trialEndsAt" | "currentPeriodEnd" | "acceptedTermsAt" | "portalUrl" | "createdAt" | "updatedAt", ExtArgs["result"]["subscription"]>
  export type SubscriptionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | CustomerAccountDefaultArgs<ExtArgs>
    plan?: boolean | PlanDefaultArgs<ExtArgs>
    payments?: boolean | Subscription$paymentsArgs<ExtArgs>
    provisioningJob?: boolean | Subscription$provisioningJobArgs<ExtArgs>
    _count?: boolean | SubscriptionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SubscriptionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | CustomerAccountDefaultArgs<ExtArgs>
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }
  export type SubscriptionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | CustomerAccountDefaultArgs<ExtArgs>
    plan?: boolean | PlanDefaultArgs<ExtArgs>
  }

  export type $SubscriptionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Subscription"
    objects: {
      customer: Prisma.$CustomerAccountPayload<ExtArgs>
      plan: Prisma.$PlanPayload<ExtArgs>
      payments: Prisma.$BillingPaymentPayload<ExtArgs>[]
      provisioningJob: Prisma.$ProvisioningJobPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      customerId: string
      planId: string
      tenantId: string | null
      status: $Enums.SubscriptionStatus
      billingCycle: $Enums.BillingCycle
      trialEndsAt: Date | null
      currentPeriodEnd: Date | null
      acceptedTermsAt: Date
      portalUrl: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["subscription"]>
    composites: {}
  }

  type SubscriptionGetPayload<S extends boolean | null | undefined | SubscriptionDefaultArgs> = $Result.GetResult<Prisma.$SubscriptionPayload, S>

  type SubscriptionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SubscriptionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SubscriptionCountAggregateInputType | true
    }

  export interface SubscriptionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Subscription'], meta: { name: 'Subscription' } }
    /**
     * Find zero or one Subscription that matches the filter.
     * @param {SubscriptionFindUniqueArgs} args - Arguments to find a Subscription
     * @example
     * // Get one Subscription
     * const subscription = await prisma.subscription.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SubscriptionFindUniqueArgs>(args: SelectSubset<T, SubscriptionFindUniqueArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Subscription that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SubscriptionFindUniqueOrThrowArgs} args - Arguments to find a Subscription
     * @example
     * // Get one Subscription
     * const subscription = await prisma.subscription.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SubscriptionFindUniqueOrThrowArgs>(args: SelectSubset<T, SubscriptionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Subscription that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionFindFirstArgs} args - Arguments to find a Subscription
     * @example
     * // Get one Subscription
     * const subscription = await prisma.subscription.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SubscriptionFindFirstArgs>(args?: SelectSubset<T, SubscriptionFindFirstArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Subscription that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionFindFirstOrThrowArgs} args - Arguments to find a Subscription
     * @example
     * // Get one Subscription
     * const subscription = await prisma.subscription.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SubscriptionFindFirstOrThrowArgs>(args?: SelectSubset<T, SubscriptionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Subscriptions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Subscriptions
     * const subscriptions = await prisma.subscription.findMany()
     * 
     * // Get first 10 Subscriptions
     * const subscriptions = await prisma.subscription.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const subscriptionWithIdOnly = await prisma.subscription.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SubscriptionFindManyArgs>(args?: SelectSubset<T, SubscriptionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Subscription.
     * @param {SubscriptionCreateArgs} args - Arguments to create a Subscription.
     * @example
     * // Create one Subscription
     * const Subscription = await prisma.subscription.create({
     *   data: {
     *     // ... data to create a Subscription
     *   }
     * })
     * 
     */
    create<T extends SubscriptionCreateArgs>(args: SelectSubset<T, SubscriptionCreateArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Subscriptions.
     * @param {SubscriptionCreateManyArgs} args - Arguments to create many Subscriptions.
     * @example
     * // Create many Subscriptions
     * const subscription = await prisma.subscription.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SubscriptionCreateManyArgs>(args?: SelectSubset<T, SubscriptionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Subscriptions and returns the data saved in the database.
     * @param {SubscriptionCreateManyAndReturnArgs} args - Arguments to create many Subscriptions.
     * @example
     * // Create many Subscriptions
     * const subscription = await prisma.subscription.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Subscriptions and only return the `id`
     * const subscriptionWithIdOnly = await prisma.subscription.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SubscriptionCreateManyAndReturnArgs>(args?: SelectSubset<T, SubscriptionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Subscription.
     * @param {SubscriptionDeleteArgs} args - Arguments to delete one Subscription.
     * @example
     * // Delete one Subscription
     * const Subscription = await prisma.subscription.delete({
     *   where: {
     *     // ... filter to delete one Subscription
     *   }
     * })
     * 
     */
    delete<T extends SubscriptionDeleteArgs>(args: SelectSubset<T, SubscriptionDeleteArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Subscription.
     * @param {SubscriptionUpdateArgs} args - Arguments to update one Subscription.
     * @example
     * // Update one Subscription
     * const subscription = await prisma.subscription.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SubscriptionUpdateArgs>(args: SelectSubset<T, SubscriptionUpdateArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Subscriptions.
     * @param {SubscriptionDeleteManyArgs} args - Arguments to filter Subscriptions to delete.
     * @example
     * // Delete a few Subscriptions
     * const { count } = await prisma.subscription.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SubscriptionDeleteManyArgs>(args?: SelectSubset<T, SubscriptionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Subscriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Subscriptions
     * const subscription = await prisma.subscription.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SubscriptionUpdateManyArgs>(args: SelectSubset<T, SubscriptionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Subscriptions and returns the data updated in the database.
     * @param {SubscriptionUpdateManyAndReturnArgs} args - Arguments to update many Subscriptions.
     * @example
     * // Update many Subscriptions
     * const subscription = await prisma.subscription.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Subscriptions and only return the `id`
     * const subscriptionWithIdOnly = await prisma.subscription.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SubscriptionUpdateManyAndReturnArgs>(args: SelectSubset<T, SubscriptionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Subscription.
     * @param {SubscriptionUpsertArgs} args - Arguments to update or create a Subscription.
     * @example
     * // Update or create a Subscription
     * const subscription = await prisma.subscription.upsert({
     *   create: {
     *     // ... data to create a Subscription
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Subscription we want to update
     *   }
     * })
     */
    upsert<T extends SubscriptionUpsertArgs>(args: SelectSubset<T, SubscriptionUpsertArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Subscriptions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionCountArgs} args - Arguments to filter Subscriptions to count.
     * @example
     * // Count the number of Subscriptions
     * const count = await prisma.subscription.count({
     *   where: {
     *     // ... the filter for the Subscriptions we want to count
     *   }
     * })
    **/
    count<T extends SubscriptionCountArgs>(
      args?: Subset<T, SubscriptionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SubscriptionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Subscription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SubscriptionAggregateArgs>(args: Subset<T, SubscriptionAggregateArgs>): Prisma.PrismaPromise<GetSubscriptionAggregateType<T>>

    /**
     * Group by Subscription.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SubscriptionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SubscriptionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SubscriptionGroupByArgs['orderBy'] }
        : { orderBy?: SubscriptionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SubscriptionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubscriptionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Subscription model
   */
  readonly fields: SubscriptionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Subscription.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SubscriptionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer<T extends CustomerAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CustomerAccountDefaultArgs<ExtArgs>>): Prisma__CustomerAccountClient<$Result.GetResult<Prisma.$CustomerAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    plan<T extends PlanDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PlanDefaultArgs<ExtArgs>>): Prisma__PlanClient<$Result.GetResult<Prisma.$PlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    payments<T extends Subscription$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, Subscription$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    provisioningJob<T extends Subscription$provisioningJobArgs<ExtArgs> = {}>(args?: Subset<T, Subscription$provisioningJobArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Subscription model
   */
  interface SubscriptionFieldRefs {
    readonly id: FieldRef<"Subscription", 'String'>
    readonly customerId: FieldRef<"Subscription", 'String'>
    readonly planId: FieldRef<"Subscription", 'String'>
    readonly tenantId: FieldRef<"Subscription", 'String'>
    readonly status: FieldRef<"Subscription", 'SubscriptionStatus'>
    readonly billingCycle: FieldRef<"Subscription", 'BillingCycle'>
    readonly trialEndsAt: FieldRef<"Subscription", 'DateTime'>
    readonly currentPeriodEnd: FieldRef<"Subscription", 'DateTime'>
    readonly acceptedTermsAt: FieldRef<"Subscription", 'DateTime'>
    readonly portalUrl: FieldRef<"Subscription", 'String'>
    readonly createdAt: FieldRef<"Subscription", 'DateTime'>
    readonly updatedAt: FieldRef<"Subscription", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Subscription findUnique
   */
  export type SubscriptionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscription to fetch.
     */
    where: SubscriptionWhereUniqueInput
  }

  /**
   * Subscription findUniqueOrThrow
   */
  export type SubscriptionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscription to fetch.
     */
    where: SubscriptionWhereUniqueInput
  }

  /**
   * Subscription findFirst
   */
  export type SubscriptionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscription to fetch.
     */
    where?: SubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Subscriptions to fetch.
     */
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Subscriptions.
     */
    cursor?: SubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Subscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Subscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Subscriptions.
     */
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * Subscription findFirstOrThrow
   */
  export type SubscriptionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscription to fetch.
     */
    where?: SubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Subscriptions to fetch.
     */
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Subscriptions.
     */
    cursor?: SubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Subscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Subscriptions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Subscriptions.
     */
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * Subscription findMany
   */
  export type SubscriptionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter, which Subscriptions to fetch.
     */
    where?: SubscriptionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Subscriptions to fetch.
     */
    orderBy?: SubscriptionOrderByWithRelationInput | SubscriptionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Subscriptions.
     */
    cursor?: SubscriptionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Subscriptions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Subscriptions.
     */
    skip?: number
    distinct?: SubscriptionScalarFieldEnum | SubscriptionScalarFieldEnum[]
  }

  /**
   * Subscription create
   */
  export type SubscriptionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * The data needed to create a Subscription.
     */
    data: XOR<SubscriptionCreateInput, SubscriptionUncheckedCreateInput>
  }

  /**
   * Subscription createMany
   */
  export type SubscriptionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Subscriptions.
     */
    data: SubscriptionCreateManyInput | SubscriptionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Subscription createManyAndReturn
   */
  export type SubscriptionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * The data used to create many Subscriptions.
     */
    data: SubscriptionCreateManyInput | SubscriptionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Subscription update
   */
  export type SubscriptionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * The data needed to update a Subscription.
     */
    data: XOR<SubscriptionUpdateInput, SubscriptionUncheckedUpdateInput>
    /**
     * Choose, which Subscription to update.
     */
    where: SubscriptionWhereUniqueInput
  }

  /**
   * Subscription updateMany
   */
  export type SubscriptionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Subscriptions.
     */
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyInput>
    /**
     * Filter which Subscriptions to update
     */
    where?: SubscriptionWhereInput
    /**
     * Limit how many Subscriptions to update.
     */
    limit?: number
  }

  /**
   * Subscription updateManyAndReturn
   */
  export type SubscriptionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * The data used to update Subscriptions.
     */
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyInput>
    /**
     * Filter which Subscriptions to update
     */
    where?: SubscriptionWhereInput
    /**
     * Limit how many Subscriptions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Subscription upsert
   */
  export type SubscriptionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * The filter to search for the Subscription to update in case it exists.
     */
    where: SubscriptionWhereUniqueInput
    /**
     * In case the Subscription found by the `where` argument doesn't exist, create a new Subscription with this data.
     */
    create: XOR<SubscriptionCreateInput, SubscriptionUncheckedCreateInput>
    /**
     * In case the Subscription was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SubscriptionUpdateInput, SubscriptionUncheckedUpdateInput>
  }

  /**
   * Subscription delete
   */
  export type SubscriptionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
    /**
     * Filter which Subscription to delete.
     */
    where: SubscriptionWhereUniqueInput
  }

  /**
   * Subscription deleteMany
   */
  export type SubscriptionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Subscriptions to delete
     */
    where?: SubscriptionWhereInput
    /**
     * Limit how many Subscriptions to delete.
     */
    limit?: number
  }

  /**
   * Subscription.payments
   */
  export type Subscription$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    where?: BillingPaymentWhereInput
    orderBy?: BillingPaymentOrderByWithRelationInput | BillingPaymentOrderByWithRelationInput[]
    cursor?: BillingPaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BillingPaymentScalarFieldEnum | BillingPaymentScalarFieldEnum[]
  }

  /**
   * Subscription.provisioningJob
   */
  export type Subscription$provisioningJobArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    where?: ProvisioningJobWhereInput
  }

  /**
   * Subscription without action
   */
  export type SubscriptionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Subscription
     */
    omit?: SubscriptionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
  }


  /**
   * Model BillingPayment
   */

  export type AggregateBillingPayment = {
    _count: BillingPaymentCountAggregateOutputType | null
    _avg: BillingPaymentAvgAggregateOutputType | null
    _sum: BillingPaymentSumAggregateOutputType | null
    _min: BillingPaymentMinAggregateOutputType | null
    _max: BillingPaymentMaxAggregateOutputType | null
  }

  export type BillingPaymentAvgAggregateOutputType = {
    amountPaisa: number | null
  }

  export type BillingPaymentSumAggregateOutputType = {
    amountPaisa: number | null
  }

  export type BillingPaymentMinAggregateOutputType = {
    id: string | null
    subscriptionId: string | null
    referenceNo: string | null
    method: $Enums.PaymentMethod | null
    amountPaisa: number | null
    status: $Enums.BillingPaymentStatus | null
    gatewayTxnId: string | null
    challanProofUrl: string | null
    challanRefNo: string | null
    verifiedAt: Date | null
    createdAt: Date | null
  }

  export type BillingPaymentMaxAggregateOutputType = {
    id: string | null
    subscriptionId: string | null
    referenceNo: string | null
    method: $Enums.PaymentMethod | null
    amountPaisa: number | null
    status: $Enums.BillingPaymentStatus | null
    gatewayTxnId: string | null
    challanProofUrl: string | null
    challanRefNo: string | null
    verifiedAt: Date | null
    createdAt: Date | null
  }

  export type BillingPaymentCountAggregateOutputType = {
    id: number
    subscriptionId: number
    referenceNo: number
    method: number
    amountPaisa: number
    status: number
    gatewayTxnId: number
    challanProofUrl: number
    challanRefNo: number
    verifiedAt: number
    createdAt: number
    _all: number
  }


  export type BillingPaymentAvgAggregateInputType = {
    amountPaisa?: true
  }

  export type BillingPaymentSumAggregateInputType = {
    amountPaisa?: true
  }

  export type BillingPaymentMinAggregateInputType = {
    id?: true
    subscriptionId?: true
    referenceNo?: true
    method?: true
    amountPaisa?: true
    status?: true
    gatewayTxnId?: true
    challanProofUrl?: true
    challanRefNo?: true
    verifiedAt?: true
    createdAt?: true
  }

  export type BillingPaymentMaxAggregateInputType = {
    id?: true
    subscriptionId?: true
    referenceNo?: true
    method?: true
    amountPaisa?: true
    status?: true
    gatewayTxnId?: true
    challanProofUrl?: true
    challanRefNo?: true
    verifiedAt?: true
    createdAt?: true
  }

  export type BillingPaymentCountAggregateInputType = {
    id?: true
    subscriptionId?: true
    referenceNo?: true
    method?: true
    amountPaisa?: true
    status?: true
    gatewayTxnId?: true
    challanProofUrl?: true
    challanRefNo?: true
    verifiedAt?: true
    createdAt?: true
    _all?: true
  }

  export type BillingPaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BillingPayment to aggregate.
     */
    where?: BillingPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillingPayments to fetch.
     */
    orderBy?: BillingPaymentOrderByWithRelationInput | BillingPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BillingPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillingPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillingPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BillingPayments
    **/
    _count?: true | BillingPaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BillingPaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BillingPaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BillingPaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BillingPaymentMaxAggregateInputType
  }

  export type GetBillingPaymentAggregateType<T extends BillingPaymentAggregateArgs> = {
        [P in keyof T & keyof AggregateBillingPayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBillingPayment[P]>
      : GetScalarType<T[P], AggregateBillingPayment[P]>
  }




  export type BillingPaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BillingPaymentWhereInput
    orderBy?: BillingPaymentOrderByWithAggregationInput | BillingPaymentOrderByWithAggregationInput[]
    by: BillingPaymentScalarFieldEnum[] | BillingPaymentScalarFieldEnum
    having?: BillingPaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BillingPaymentCountAggregateInputType | true
    _avg?: BillingPaymentAvgAggregateInputType
    _sum?: BillingPaymentSumAggregateInputType
    _min?: BillingPaymentMinAggregateInputType
    _max?: BillingPaymentMaxAggregateInputType
  }

  export type BillingPaymentGroupByOutputType = {
    id: string
    subscriptionId: string
    referenceNo: string
    method: $Enums.PaymentMethod
    amountPaisa: number
    status: $Enums.BillingPaymentStatus
    gatewayTxnId: string | null
    challanProofUrl: string | null
    challanRefNo: string | null
    verifiedAt: Date | null
    createdAt: Date
    _count: BillingPaymentCountAggregateOutputType | null
    _avg: BillingPaymentAvgAggregateOutputType | null
    _sum: BillingPaymentSumAggregateOutputType | null
    _min: BillingPaymentMinAggregateOutputType | null
    _max: BillingPaymentMaxAggregateOutputType | null
  }

  type GetBillingPaymentGroupByPayload<T extends BillingPaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BillingPaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BillingPaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BillingPaymentGroupByOutputType[P]>
            : GetScalarType<T[P], BillingPaymentGroupByOutputType[P]>
        }
      >
    >


  export type BillingPaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subscriptionId?: boolean
    referenceNo?: boolean
    method?: boolean
    amountPaisa?: boolean
    status?: boolean
    gatewayTxnId?: boolean
    challanProofUrl?: boolean
    challanRefNo?: boolean
    verifiedAt?: boolean
    createdAt?: boolean
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["billingPayment"]>

  export type BillingPaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subscriptionId?: boolean
    referenceNo?: boolean
    method?: boolean
    amountPaisa?: boolean
    status?: boolean
    gatewayTxnId?: boolean
    challanProofUrl?: boolean
    challanRefNo?: boolean
    verifiedAt?: boolean
    createdAt?: boolean
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["billingPayment"]>

  export type BillingPaymentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subscriptionId?: boolean
    referenceNo?: boolean
    method?: boolean
    amountPaisa?: boolean
    status?: boolean
    gatewayTxnId?: boolean
    challanProofUrl?: boolean
    challanRefNo?: boolean
    verifiedAt?: boolean
    createdAt?: boolean
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["billingPayment"]>

  export type BillingPaymentSelectScalar = {
    id?: boolean
    subscriptionId?: boolean
    referenceNo?: boolean
    method?: boolean
    amountPaisa?: boolean
    status?: boolean
    gatewayTxnId?: boolean
    challanProofUrl?: boolean
    challanRefNo?: boolean
    verifiedAt?: boolean
    createdAt?: boolean
  }

  export type BillingPaymentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "subscriptionId" | "referenceNo" | "method" | "amountPaisa" | "status" | "gatewayTxnId" | "challanProofUrl" | "challanRefNo" | "verifiedAt" | "createdAt", ExtArgs["result"]["billingPayment"]>
  export type BillingPaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }
  export type BillingPaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }
  export type BillingPaymentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }

  export type $BillingPaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BillingPayment"
    objects: {
      subscription: Prisma.$SubscriptionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      subscriptionId: string
      referenceNo: string
      method: $Enums.PaymentMethod
      amountPaisa: number
      status: $Enums.BillingPaymentStatus
      gatewayTxnId: string | null
      challanProofUrl: string | null
      challanRefNo: string | null
      verifiedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["billingPayment"]>
    composites: {}
  }

  type BillingPaymentGetPayload<S extends boolean | null | undefined | BillingPaymentDefaultArgs> = $Result.GetResult<Prisma.$BillingPaymentPayload, S>

  type BillingPaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BillingPaymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BillingPaymentCountAggregateInputType | true
    }

  export interface BillingPaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BillingPayment'], meta: { name: 'BillingPayment' } }
    /**
     * Find zero or one BillingPayment that matches the filter.
     * @param {BillingPaymentFindUniqueArgs} args - Arguments to find a BillingPayment
     * @example
     * // Get one BillingPayment
     * const billingPayment = await prisma.billingPayment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BillingPaymentFindUniqueArgs>(args: SelectSubset<T, BillingPaymentFindUniqueArgs<ExtArgs>>): Prisma__BillingPaymentClient<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BillingPayment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BillingPaymentFindUniqueOrThrowArgs} args - Arguments to find a BillingPayment
     * @example
     * // Get one BillingPayment
     * const billingPayment = await prisma.billingPayment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BillingPaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, BillingPaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BillingPaymentClient<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BillingPayment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingPaymentFindFirstArgs} args - Arguments to find a BillingPayment
     * @example
     * // Get one BillingPayment
     * const billingPayment = await prisma.billingPayment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BillingPaymentFindFirstArgs>(args?: SelectSubset<T, BillingPaymentFindFirstArgs<ExtArgs>>): Prisma__BillingPaymentClient<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BillingPayment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingPaymentFindFirstOrThrowArgs} args - Arguments to find a BillingPayment
     * @example
     * // Get one BillingPayment
     * const billingPayment = await prisma.billingPayment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BillingPaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, BillingPaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__BillingPaymentClient<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BillingPayments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingPaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BillingPayments
     * const billingPayments = await prisma.billingPayment.findMany()
     * 
     * // Get first 10 BillingPayments
     * const billingPayments = await prisma.billingPayment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const billingPaymentWithIdOnly = await prisma.billingPayment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BillingPaymentFindManyArgs>(args?: SelectSubset<T, BillingPaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BillingPayment.
     * @param {BillingPaymentCreateArgs} args - Arguments to create a BillingPayment.
     * @example
     * // Create one BillingPayment
     * const BillingPayment = await prisma.billingPayment.create({
     *   data: {
     *     // ... data to create a BillingPayment
     *   }
     * })
     * 
     */
    create<T extends BillingPaymentCreateArgs>(args: SelectSubset<T, BillingPaymentCreateArgs<ExtArgs>>): Prisma__BillingPaymentClient<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BillingPayments.
     * @param {BillingPaymentCreateManyArgs} args - Arguments to create many BillingPayments.
     * @example
     * // Create many BillingPayments
     * const billingPayment = await prisma.billingPayment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BillingPaymentCreateManyArgs>(args?: SelectSubset<T, BillingPaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BillingPayments and returns the data saved in the database.
     * @param {BillingPaymentCreateManyAndReturnArgs} args - Arguments to create many BillingPayments.
     * @example
     * // Create many BillingPayments
     * const billingPayment = await prisma.billingPayment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BillingPayments and only return the `id`
     * const billingPaymentWithIdOnly = await prisma.billingPayment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BillingPaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, BillingPaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BillingPayment.
     * @param {BillingPaymentDeleteArgs} args - Arguments to delete one BillingPayment.
     * @example
     * // Delete one BillingPayment
     * const BillingPayment = await prisma.billingPayment.delete({
     *   where: {
     *     // ... filter to delete one BillingPayment
     *   }
     * })
     * 
     */
    delete<T extends BillingPaymentDeleteArgs>(args: SelectSubset<T, BillingPaymentDeleteArgs<ExtArgs>>): Prisma__BillingPaymentClient<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BillingPayment.
     * @param {BillingPaymentUpdateArgs} args - Arguments to update one BillingPayment.
     * @example
     * // Update one BillingPayment
     * const billingPayment = await prisma.billingPayment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BillingPaymentUpdateArgs>(args: SelectSubset<T, BillingPaymentUpdateArgs<ExtArgs>>): Prisma__BillingPaymentClient<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BillingPayments.
     * @param {BillingPaymentDeleteManyArgs} args - Arguments to filter BillingPayments to delete.
     * @example
     * // Delete a few BillingPayments
     * const { count } = await prisma.billingPayment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BillingPaymentDeleteManyArgs>(args?: SelectSubset<T, BillingPaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BillingPayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingPaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BillingPayments
     * const billingPayment = await prisma.billingPayment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BillingPaymentUpdateManyArgs>(args: SelectSubset<T, BillingPaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BillingPayments and returns the data updated in the database.
     * @param {BillingPaymentUpdateManyAndReturnArgs} args - Arguments to update many BillingPayments.
     * @example
     * // Update many BillingPayments
     * const billingPayment = await prisma.billingPayment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BillingPayments and only return the `id`
     * const billingPaymentWithIdOnly = await prisma.billingPayment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BillingPaymentUpdateManyAndReturnArgs>(args: SelectSubset<T, BillingPaymentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BillingPayment.
     * @param {BillingPaymentUpsertArgs} args - Arguments to update or create a BillingPayment.
     * @example
     * // Update or create a BillingPayment
     * const billingPayment = await prisma.billingPayment.upsert({
     *   create: {
     *     // ... data to create a BillingPayment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BillingPayment we want to update
     *   }
     * })
     */
    upsert<T extends BillingPaymentUpsertArgs>(args: SelectSubset<T, BillingPaymentUpsertArgs<ExtArgs>>): Prisma__BillingPaymentClient<$Result.GetResult<Prisma.$BillingPaymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BillingPayments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingPaymentCountArgs} args - Arguments to filter BillingPayments to count.
     * @example
     * // Count the number of BillingPayments
     * const count = await prisma.billingPayment.count({
     *   where: {
     *     // ... the filter for the BillingPayments we want to count
     *   }
     * })
    **/
    count<T extends BillingPaymentCountArgs>(
      args?: Subset<T, BillingPaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BillingPaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BillingPayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingPaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BillingPaymentAggregateArgs>(args: Subset<T, BillingPaymentAggregateArgs>): Prisma.PrismaPromise<GetBillingPaymentAggregateType<T>>

    /**
     * Group by BillingPayment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingPaymentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BillingPaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BillingPaymentGroupByArgs['orderBy'] }
        : { orderBy?: BillingPaymentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BillingPaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBillingPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BillingPayment model
   */
  readonly fields: BillingPaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BillingPayment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BillingPaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    subscription<T extends SubscriptionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SubscriptionDefaultArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BillingPayment model
   */
  interface BillingPaymentFieldRefs {
    readonly id: FieldRef<"BillingPayment", 'String'>
    readonly subscriptionId: FieldRef<"BillingPayment", 'String'>
    readonly referenceNo: FieldRef<"BillingPayment", 'String'>
    readonly method: FieldRef<"BillingPayment", 'PaymentMethod'>
    readonly amountPaisa: FieldRef<"BillingPayment", 'Int'>
    readonly status: FieldRef<"BillingPayment", 'BillingPaymentStatus'>
    readonly gatewayTxnId: FieldRef<"BillingPayment", 'String'>
    readonly challanProofUrl: FieldRef<"BillingPayment", 'String'>
    readonly challanRefNo: FieldRef<"BillingPayment", 'String'>
    readonly verifiedAt: FieldRef<"BillingPayment", 'DateTime'>
    readonly createdAt: FieldRef<"BillingPayment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BillingPayment findUnique
   */
  export type BillingPaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * Filter, which BillingPayment to fetch.
     */
    where: BillingPaymentWhereUniqueInput
  }

  /**
   * BillingPayment findUniqueOrThrow
   */
  export type BillingPaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * Filter, which BillingPayment to fetch.
     */
    where: BillingPaymentWhereUniqueInput
  }

  /**
   * BillingPayment findFirst
   */
  export type BillingPaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * Filter, which BillingPayment to fetch.
     */
    where?: BillingPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillingPayments to fetch.
     */
    orderBy?: BillingPaymentOrderByWithRelationInput | BillingPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BillingPayments.
     */
    cursor?: BillingPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillingPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillingPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BillingPayments.
     */
    distinct?: BillingPaymentScalarFieldEnum | BillingPaymentScalarFieldEnum[]
  }

  /**
   * BillingPayment findFirstOrThrow
   */
  export type BillingPaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * Filter, which BillingPayment to fetch.
     */
    where?: BillingPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillingPayments to fetch.
     */
    orderBy?: BillingPaymentOrderByWithRelationInput | BillingPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BillingPayments.
     */
    cursor?: BillingPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillingPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillingPayments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BillingPayments.
     */
    distinct?: BillingPaymentScalarFieldEnum | BillingPaymentScalarFieldEnum[]
  }

  /**
   * BillingPayment findMany
   */
  export type BillingPaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * Filter, which BillingPayments to fetch.
     */
    where?: BillingPaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillingPayments to fetch.
     */
    orderBy?: BillingPaymentOrderByWithRelationInput | BillingPaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BillingPayments.
     */
    cursor?: BillingPaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillingPayments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillingPayments.
     */
    skip?: number
    distinct?: BillingPaymentScalarFieldEnum | BillingPaymentScalarFieldEnum[]
  }

  /**
   * BillingPayment create
   */
  export type BillingPaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a BillingPayment.
     */
    data: XOR<BillingPaymentCreateInput, BillingPaymentUncheckedCreateInput>
  }

  /**
   * BillingPayment createMany
   */
  export type BillingPaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BillingPayments.
     */
    data: BillingPaymentCreateManyInput | BillingPaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BillingPayment createManyAndReturn
   */
  export type BillingPaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * The data used to create many BillingPayments.
     */
    data: BillingPaymentCreateManyInput | BillingPaymentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * BillingPayment update
   */
  export type BillingPaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a BillingPayment.
     */
    data: XOR<BillingPaymentUpdateInput, BillingPaymentUncheckedUpdateInput>
    /**
     * Choose, which BillingPayment to update.
     */
    where: BillingPaymentWhereUniqueInput
  }

  /**
   * BillingPayment updateMany
   */
  export type BillingPaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BillingPayments.
     */
    data: XOR<BillingPaymentUpdateManyMutationInput, BillingPaymentUncheckedUpdateManyInput>
    /**
     * Filter which BillingPayments to update
     */
    where?: BillingPaymentWhereInput
    /**
     * Limit how many BillingPayments to update.
     */
    limit?: number
  }

  /**
   * BillingPayment updateManyAndReturn
   */
  export type BillingPaymentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * The data used to update BillingPayments.
     */
    data: XOR<BillingPaymentUpdateManyMutationInput, BillingPaymentUncheckedUpdateManyInput>
    /**
     * Filter which BillingPayments to update
     */
    where?: BillingPaymentWhereInput
    /**
     * Limit how many BillingPayments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * BillingPayment upsert
   */
  export type BillingPaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the BillingPayment to update in case it exists.
     */
    where: BillingPaymentWhereUniqueInput
    /**
     * In case the BillingPayment found by the `where` argument doesn't exist, create a new BillingPayment with this data.
     */
    create: XOR<BillingPaymentCreateInput, BillingPaymentUncheckedCreateInput>
    /**
     * In case the BillingPayment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BillingPaymentUpdateInput, BillingPaymentUncheckedUpdateInput>
  }

  /**
   * BillingPayment delete
   */
  export type BillingPaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
    /**
     * Filter which BillingPayment to delete.
     */
    where: BillingPaymentWhereUniqueInput
  }

  /**
   * BillingPayment deleteMany
   */
  export type BillingPaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BillingPayments to delete
     */
    where?: BillingPaymentWhereInput
    /**
     * Limit how many BillingPayments to delete.
     */
    limit?: number
  }

  /**
   * BillingPayment without action
   */
  export type BillingPaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingPayment
     */
    select?: BillingPaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingPayment
     */
    omit?: BillingPaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BillingPaymentInclude<ExtArgs> | null
  }


  /**
   * Model ProvisioningJob
   */

  export type AggregateProvisioningJob = {
    _count: ProvisioningJobCountAggregateOutputType | null
    _avg: ProvisioningJobAvgAggregateOutputType | null
    _sum: ProvisioningJobSumAggregateOutputType | null
    _min: ProvisioningJobMinAggregateOutputType | null
    _max: ProvisioningJobMaxAggregateOutputType | null
  }

  export type ProvisioningJobAvgAggregateOutputType = {
    attempts: number | null
  }

  export type ProvisioningJobSumAggregateOutputType = {
    attempts: number | null
  }

  export type ProvisioningJobMinAggregateOutputType = {
    id: string | null
    subscriptionId: string | null
    idempotencyKey: string | null
    status: $Enums.ProvisioningStatus | null
    attempts: number | null
    lastError: string | null
    nextRetryAt: Date | null
    tenantId: string | null
    portalUrl: string | null
    completedAt: Date | null
    createdAt: Date | null
  }

  export type ProvisioningJobMaxAggregateOutputType = {
    id: string | null
    subscriptionId: string | null
    idempotencyKey: string | null
    status: $Enums.ProvisioningStatus | null
    attempts: number | null
    lastError: string | null
    nextRetryAt: Date | null
    tenantId: string | null
    portalUrl: string | null
    completedAt: Date | null
    createdAt: Date | null
  }

  export type ProvisioningJobCountAggregateOutputType = {
    id: number
    subscriptionId: number
    idempotencyKey: number
    status: number
    attempts: number
    lastError: number
    nextRetryAt: number
    tenantId: number
    portalUrl: number
    completedAt: number
    createdAt: number
    _all: number
  }


  export type ProvisioningJobAvgAggregateInputType = {
    attempts?: true
  }

  export type ProvisioningJobSumAggregateInputType = {
    attempts?: true
  }

  export type ProvisioningJobMinAggregateInputType = {
    id?: true
    subscriptionId?: true
    idempotencyKey?: true
    status?: true
    attempts?: true
    lastError?: true
    nextRetryAt?: true
    tenantId?: true
    portalUrl?: true
    completedAt?: true
    createdAt?: true
  }

  export type ProvisioningJobMaxAggregateInputType = {
    id?: true
    subscriptionId?: true
    idempotencyKey?: true
    status?: true
    attempts?: true
    lastError?: true
    nextRetryAt?: true
    tenantId?: true
    portalUrl?: true
    completedAt?: true
    createdAt?: true
  }

  export type ProvisioningJobCountAggregateInputType = {
    id?: true
    subscriptionId?: true
    idempotencyKey?: true
    status?: true
    attempts?: true
    lastError?: true
    nextRetryAt?: true
    tenantId?: true
    portalUrl?: true
    completedAt?: true
    createdAt?: true
    _all?: true
  }

  export type ProvisioningJobAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProvisioningJob to aggregate.
     */
    where?: ProvisioningJobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProvisioningJobs to fetch.
     */
    orderBy?: ProvisioningJobOrderByWithRelationInput | ProvisioningJobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProvisioningJobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProvisioningJobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProvisioningJobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProvisioningJobs
    **/
    _count?: true | ProvisioningJobCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProvisioningJobAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProvisioningJobSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProvisioningJobMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProvisioningJobMaxAggregateInputType
  }

  export type GetProvisioningJobAggregateType<T extends ProvisioningJobAggregateArgs> = {
        [P in keyof T & keyof AggregateProvisioningJob]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProvisioningJob[P]>
      : GetScalarType<T[P], AggregateProvisioningJob[P]>
  }




  export type ProvisioningJobGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProvisioningJobWhereInput
    orderBy?: ProvisioningJobOrderByWithAggregationInput | ProvisioningJobOrderByWithAggregationInput[]
    by: ProvisioningJobScalarFieldEnum[] | ProvisioningJobScalarFieldEnum
    having?: ProvisioningJobScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProvisioningJobCountAggregateInputType | true
    _avg?: ProvisioningJobAvgAggregateInputType
    _sum?: ProvisioningJobSumAggregateInputType
    _min?: ProvisioningJobMinAggregateInputType
    _max?: ProvisioningJobMaxAggregateInputType
  }

  export type ProvisioningJobGroupByOutputType = {
    id: string
    subscriptionId: string
    idempotencyKey: string
    status: $Enums.ProvisioningStatus
    attempts: number
    lastError: string | null
    nextRetryAt: Date | null
    tenantId: string | null
    portalUrl: string | null
    completedAt: Date | null
    createdAt: Date
    _count: ProvisioningJobCountAggregateOutputType | null
    _avg: ProvisioningJobAvgAggregateOutputType | null
    _sum: ProvisioningJobSumAggregateOutputType | null
    _min: ProvisioningJobMinAggregateOutputType | null
    _max: ProvisioningJobMaxAggregateOutputType | null
  }

  type GetProvisioningJobGroupByPayload<T extends ProvisioningJobGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProvisioningJobGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProvisioningJobGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProvisioningJobGroupByOutputType[P]>
            : GetScalarType<T[P], ProvisioningJobGroupByOutputType[P]>
        }
      >
    >


  export type ProvisioningJobSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subscriptionId?: boolean
    idempotencyKey?: boolean
    status?: boolean
    attempts?: boolean
    lastError?: boolean
    nextRetryAt?: boolean
    tenantId?: boolean
    portalUrl?: boolean
    completedAt?: boolean
    createdAt?: boolean
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["provisioningJob"]>

  export type ProvisioningJobSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subscriptionId?: boolean
    idempotencyKey?: boolean
    status?: boolean
    attempts?: boolean
    lastError?: boolean
    nextRetryAt?: boolean
    tenantId?: boolean
    portalUrl?: boolean
    completedAt?: boolean
    createdAt?: boolean
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["provisioningJob"]>

  export type ProvisioningJobSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subscriptionId?: boolean
    idempotencyKey?: boolean
    status?: boolean
    attempts?: boolean
    lastError?: boolean
    nextRetryAt?: boolean
    tenantId?: boolean
    portalUrl?: boolean
    completedAt?: boolean
    createdAt?: boolean
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["provisioningJob"]>

  export type ProvisioningJobSelectScalar = {
    id?: boolean
    subscriptionId?: boolean
    idempotencyKey?: boolean
    status?: boolean
    attempts?: boolean
    lastError?: boolean
    nextRetryAt?: boolean
    tenantId?: boolean
    portalUrl?: boolean
    completedAt?: boolean
    createdAt?: boolean
  }

  export type ProvisioningJobOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "subscriptionId" | "idempotencyKey" | "status" | "attempts" | "lastError" | "nextRetryAt" | "tenantId" | "portalUrl" | "completedAt" | "createdAt", ExtArgs["result"]["provisioningJob"]>
  export type ProvisioningJobInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }
  export type ProvisioningJobIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }
  export type ProvisioningJobIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }

  export type $ProvisioningJobPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProvisioningJob"
    objects: {
      subscription: Prisma.$SubscriptionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      subscriptionId: string
      idempotencyKey: string
      status: $Enums.ProvisioningStatus
      attempts: number
      lastError: string | null
      nextRetryAt: Date | null
      tenantId: string | null
      portalUrl: string | null
      completedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["provisioningJob"]>
    composites: {}
  }

  type ProvisioningJobGetPayload<S extends boolean | null | undefined | ProvisioningJobDefaultArgs> = $Result.GetResult<Prisma.$ProvisioningJobPayload, S>

  type ProvisioningJobCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProvisioningJobFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProvisioningJobCountAggregateInputType | true
    }

  export interface ProvisioningJobDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProvisioningJob'], meta: { name: 'ProvisioningJob' } }
    /**
     * Find zero or one ProvisioningJob that matches the filter.
     * @param {ProvisioningJobFindUniqueArgs} args - Arguments to find a ProvisioningJob
     * @example
     * // Get one ProvisioningJob
     * const provisioningJob = await prisma.provisioningJob.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProvisioningJobFindUniqueArgs>(args: SelectSubset<T, ProvisioningJobFindUniqueArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProvisioningJob that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProvisioningJobFindUniqueOrThrowArgs} args - Arguments to find a ProvisioningJob
     * @example
     * // Get one ProvisioningJob
     * const provisioningJob = await prisma.provisioningJob.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProvisioningJobFindUniqueOrThrowArgs>(args: SelectSubset<T, ProvisioningJobFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProvisioningJob that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProvisioningJobFindFirstArgs} args - Arguments to find a ProvisioningJob
     * @example
     * // Get one ProvisioningJob
     * const provisioningJob = await prisma.provisioningJob.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProvisioningJobFindFirstArgs>(args?: SelectSubset<T, ProvisioningJobFindFirstArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProvisioningJob that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProvisioningJobFindFirstOrThrowArgs} args - Arguments to find a ProvisioningJob
     * @example
     * // Get one ProvisioningJob
     * const provisioningJob = await prisma.provisioningJob.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProvisioningJobFindFirstOrThrowArgs>(args?: SelectSubset<T, ProvisioningJobFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProvisioningJobs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProvisioningJobFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProvisioningJobs
     * const provisioningJobs = await prisma.provisioningJob.findMany()
     * 
     * // Get first 10 ProvisioningJobs
     * const provisioningJobs = await prisma.provisioningJob.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const provisioningJobWithIdOnly = await prisma.provisioningJob.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProvisioningJobFindManyArgs>(args?: SelectSubset<T, ProvisioningJobFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProvisioningJob.
     * @param {ProvisioningJobCreateArgs} args - Arguments to create a ProvisioningJob.
     * @example
     * // Create one ProvisioningJob
     * const ProvisioningJob = await prisma.provisioningJob.create({
     *   data: {
     *     // ... data to create a ProvisioningJob
     *   }
     * })
     * 
     */
    create<T extends ProvisioningJobCreateArgs>(args: SelectSubset<T, ProvisioningJobCreateArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProvisioningJobs.
     * @param {ProvisioningJobCreateManyArgs} args - Arguments to create many ProvisioningJobs.
     * @example
     * // Create many ProvisioningJobs
     * const provisioningJob = await prisma.provisioningJob.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProvisioningJobCreateManyArgs>(args?: SelectSubset<T, ProvisioningJobCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProvisioningJobs and returns the data saved in the database.
     * @param {ProvisioningJobCreateManyAndReturnArgs} args - Arguments to create many ProvisioningJobs.
     * @example
     * // Create many ProvisioningJobs
     * const provisioningJob = await prisma.provisioningJob.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProvisioningJobs and only return the `id`
     * const provisioningJobWithIdOnly = await prisma.provisioningJob.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProvisioningJobCreateManyAndReturnArgs>(args?: SelectSubset<T, ProvisioningJobCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProvisioningJob.
     * @param {ProvisioningJobDeleteArgs} args - Arguments to delete one ProvisioningJob.
     * @example
     * // Delete one ProvisioningJob
     * const ProvisioningJob = await prisma.provisioningJob.delete({
     *   where: {
     *     // ... filter to delete one ProvisioningJob
     *   }
     * })
     * 
     */
    delete<T extends ProvisioningJobDeleteArgs>(args: SelectSubset<T, ProvisioningJobDeleteArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProvisioningJob.
     * @param {ProvisioningJobUpdateArgs} args - Arguments to update one ProvisioningJob.
     * @example
     * // Update one ProvisioningJob
     * const provisioningJob = await prisma.provisioningJob.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProvisioningJobUpdateArgs>(args: SelectSubset<T, ProvisioningJobUpdateArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProvisioningJobs.
     * @param {ProvisioningJobDeleteManyArgs} args - Arguments to filter ProvisioningJobs to delete.
     * @example
     * // Delete a few ProvisioningJobs
     * const { count } = await prisma.provisioningJob.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProvisioningJobDeleteManyArgs>(args?: SelectSubset<T, ProvisioningJobDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProvisioningJobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProvisioningJobUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProvisioningJobs
     * const provisioningJob = await prisma.provisioningJob.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProvisioningJobUpdateManyArgs>(args: SelectSubset<T, ProvisioningJobUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProvisioningJobs and returns the data updated in the database.
     * @param {ProvisioningJobUpdateManyAndReturnArgs} args - Arguments to update many ProvisioningJobs.
     * @example
     * // Update many ProvisioningJobs
     * const provisioningJob = await prisma.provisioningJob.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProvisioningJobs and only return the `id`
     * const provisioningJobWithIdOnly = await prisma.provisioningJob.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProvisioningJobUpdateManyAndReturnArgs>(args: SelectSubset<T, ProvisioningJobUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProvisioningJob.
     * @param {ProvisioningJobUpsertArgs} args - Arguments to update or create a ProvisioningJob.
     * @example
     * // Update or create a ProvisioningJob
     * const provisioningJob = await prisma.provisioningJob.upsert({
     *   create: {
     *     // ... data to create a ProvisioningJob
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProvisioningJob we want to update
     *   }
     * })
     */
    upsert<T extends ProvisioningJobUpsertArgs>(args: SelectSubset<T, ProvisioningJobUpsertArgs<ExtArgs>>): Prisma__ProvisioningJobClient<$Result.GetResult<Prisma.$ProvisioningJobPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProvisioningJobs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProvisioningJobCountArgs} args - Arguments to filter ProvisioningJobs to count.
     * @example
     * // Count the number of ProvisioningJobs
     * const count = await prisma.provisioningJob.count({
     *   where: {
     *     // ... the filter for the ProvisioningJobs we want to count
     *   }
     * })
    **/
    count<T extends ProvisioningJobCountArgs>(
      args?: Subset<T, ProvisioningJobCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProvisioningJobCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProvisioningJob.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProvisioningJobAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProvisioningJobAggregateArgs>(args: Subset<T, ProvisioningJobAggregateArgs>): Prisma.PrismaPromise<GetProvisioningJobAggregateType<T>>

    /**
     * Group by ProvisioningJob.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProvisioningJobGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProvisioningJobGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProvisioningJobGroupByArgs['orderBy'] }
        : { orderBy?: ProvisioningJobGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProvisioningJobGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProvisioningJobGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProvisioningJob model
   */
  readonly fields: ProvisioningJobFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProvisioningJob.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProvisioningJobClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    subscription<T extends SubscriptionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SubscriptionDefaultArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProvisioningJob model
   */
  interface ProvisioningJobFieldRefs {
    readonly id: FieldRef<"ProvisioningJob", 'String'>
    readonly subscriptionId: FieldRef<"ProvisioningJob", 'String'>
    readonly idempotencyKey: FieldRef<"ProvisioningJob", 'String'>
    readonly status: FieldRef<"ProvisioningJob", 'ProvisioningStatus'>
    readonly attempts: FieldRef<"ProvisioningJob", 'Int'>
    readonly lastError: FieldRef<"ProvisioningJob", 'String'>
    readonly nextRetryAt: FieldRef<"ProvisioningJob", 'DateTime'>
    readonly tenantId: FieldRef<"ProvisioningJob", 'String'>
    readonly portalUrl: FieldRef<"ProvisioningJob", 'String'>
    readonly completedAt: FieldRef<"ProvisioningJob", 'DateTime'>
    readonly createdAt: FieldRef<"ProvisioningJob", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProvisioningJob findUnique
   */
  export type ProvisioningJobFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * Filter, which ProvisioningJob to fetch.
     */
    where: ProvisioningJobWhereUniqueInput
  }

  /**
   * ProvisioningJob findUniqueOrThrow
   */
  export type ProvisioningJobFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * Filter, which ProvisioningJob to fetch.
     */
    where: ProvisioningJobWhereUniqueInput
  }

  /**
   * ProvisioningJob findFirst
   */
  export type ProvisioningJobFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * Filter, which ProvisioningJob to fetch.
     */
    where?: ProvisioningJobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProvisioningJobs to fetch.
     */
    orderBy?: ProvisioningJobOrderByWithRelationInput | ProvisioningJobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProvisioningJobs.
     */
    cursor?: ProvisioningJobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProvisioningJobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProvisioningJobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProvisioningJobs.
     */
    distinct?: ProvisioningJobScalarFieldEnum | ProvisioningJobScalarFieldEnum[]
  }

  /**
   * ProvisioningJob findFirstOrThrow
   */
  export type ProvisioningJobFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * Filter, which ProvisioningJob to fetch.
     */
    where?: ProvisioningJobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProvisioningJobs to fetch.
     */
    orderBy?: ProvisioningJobOrderByWithRelationInput | ProvisioningJobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProvisioningJobs.
     */
    cursor?: ProvisioningJobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProvisioningJobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProvisioningJobs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProvisioningJobs.
     */
    distinct?: ProvisioningJobScalarFieldEnum | ProvisioningJobScalarFieldEnum[]
  }

  /**
   * ProvisioningJob findMany
   */
  export type ProvisioningJobFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * Filter, which ProvisioningJobs to fetch.
     */
    where?: ProvisioningJobWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProvisioningJobs to fetch.
     */
    orderBy?: ProvisioningJobOrderByWithRelationInput | ProvisioningJobOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProvisioningJobs.
     */
    cursor?: ProvisioningJobWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProvisioningJobs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProvisioningJobs.
     */
    skip?: number
    distinct?: ProvisioningJobScalarFieldEnum | ProvisioningJobScalarFieldEnum[]
  }

  /**
   * ProvisioningJob create
   */
  export type ProvisioningJobCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * The data needed to create a ProvisioningJob.
     */
    data: XOR<ProvisioningJobCreateInput, ProvisioningJobUncheckedCreateInput>
  }

  /**
   * ProvisioningJob createMany
   */
  export type ProvisioningJobCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProvisioningJobs.
     */
    data: ProvisioningJobCreateManyInput | ProvisioningJobCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ProvisioningJob createManyAndReturn
   */
  export type ProvisioningJobCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * The data used to create many ProvisioningJobs.
     */
    data: ProvisioningJobCreateManyInput | ProvisioningJobCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProvisioningJob update
   */
  export type ProvisioningJobUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * The data needed to update a ProvisioningJob.
     */
    data: XOR<ProvisioningJobUpdateInput, ProvisioningJobUncheckedUpdateInput>
    /**
     * Choose, which ProvisioningJob to update.
     */
    where: ProvisioningJobWhereUniqueInput
  }

  /**
   * ProvisioningJob updateMany
   */
  export type ProvisioningJobUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProvisioningJobs.
     */
    data: XOR<ProvisioningJobUpdateManyMutationInput, ProvisioningJobUncheckedUpdateManyInput>
    /**
     * Filter which ProvisioningJobs to update
     */
    where?: ProvisioningJobWhereInput
    /**
     * Limit how many ProvisioningJobs to update.
     */
    limit?: number
  }

  /**
   * ProvisioningJob updateManyAndReturn
   */
  export type ProvisioningJobUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * The data used to update ProvisioningJobs.
     */
    data: XOR<ProvisioningJobUpdateManyMutationInput, ProvisioningJobUncheckedUpdateManyInput>
    /**
     * Filter which ProvisioningJobs to update
     */
    where?: ProvisioningJobWhereInput
    /**
     * Limit how many ProvisioningJobs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ProvisioningJob upsert
   */
  export type ProvisioningJobUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * The filter to search for the ProvisioningJob to update in case it exists.
     */
    where: ProvisioningJobWhereUniqueInput
    /**
     * In case the ProvisioningJob found by the `where` argument doesn't exist, create a new ProvisioningJob with this data.
     */
    create: XOR<ProvisioningJobCreateInput, ProvisioningJobUncheckedCreateInput>
    /**
     * In case the ProvisioningJob was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProvisioningJobUpdateInput, ProvisioningJobUncheckedUpdateInput>
  }

  /**
   * ProvisioningJob delete
   */
  export type ProvisioningJobDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
    /**
     * Filter which ProvisioningJob to delete.
     */
    where: ProvisioningJobWhereUniqueInput
  }

  /**
   * ProvisioningJob deleteMany
   */
  export type ProvisioningJobDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProvisioningJobs to delete
     */
    where?: ProvisioningJobWhereInput
    /**
     * Limit how many ProvisioningJobs to delete.
     */
    limit?: number
  }

  /**
   * ProvisioningJob without action
   */
  export type ProvisioningJobDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvisioningJob
     */
    select?: ProvisioningJobSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProvisioningJob
     */
    omit?: ProvisioningJobOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProvisioningJobInclude<ExtArgs> | null
  }


  /**
   * Model DemoLead
   */

  export type AggregateDemoLead = {
    _count: DemoLeadCountAggregateOutputType | null
    _min: DemoLeadMinAggregateOutputType | null
    _max: DemoLeadMaxAggregateOutputType | null
  }

  export type DemoLeadMinAggregateOutputType = {
    id: string | null
    schoolName: string | null
    contactName: string | null
    phone: string | null
    email: string | null
    message: string | null
    createdAt: Date | null
  }

  export type DemoLeadMaxAggregateOutputType = {
    id: string | null
    schoolName: string | null
    contactName: string | null
    phone: string | null
    email: string | null
    message: string | null
    createdAt: Date | null
  }

  export type DemoLeadCountAggregateOutputType = {
    id: number
    schoolName: number
    contactName: number
    phone: number
    email: number
    message: number
    createdAt: number
    _all: number
  }


  export type DemoLeadMinAggregateInputType = {
    id?: true
    schoolName?: true
    contactName?: true
    phone?: true
    email?: true
    message?: true
    createdAt?: true
  }

  export type DemoLeadMaxAggregateInputType = {
    id?: true
    schoolName?: true
    contactName?: true
    phone?: true
    email?: true
    message?: true
    createdAt?: true
  }

  export type DemoLeadCountAggregateInputType = {
    id?: true
    schoolName?: true
    contactName?: true
    phone?: true
    email?: true
    message?: true
    createdAt?: true
    _all?: true
  }

  export type DemoLeadAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DemoLead to aggregate.
     */
    where?: DemoLeadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemoLeads to fetch.
     */
    orderBy?: DemoLeadOrderByWithRelationInput | DemoLeadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DemoLeadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemoLeads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemoLeads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DemoLeads
    **/
    _count?: true | DemoLeadCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DemoLeadMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DemoLeadMaxAggregateInputType
  }

  export type GetDemoLeadAggregateType<T extends DemoLeadAggregateArgs> = {
        [P in keyof T & keyof AggregateDemoLead]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDemoLead[P]>
      : GetScalarType<T[P], AggregateDemoLead[P]>
  }




  export type DemoLeadGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DemoLeadWhereInput
    orderBy?: DemoLeadOrderByWithAggregationInput | DemoLeadOrderByWithAggregationInput[]
    by: DemoLeadScalarFieldEnum[] | DemoLeadScalarFieldEnum
    having?: DemoLeadScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DemoLeadCountAggregateInputType | true
    _min?: DemoLeadMinAggregateInputType
    _max?: DemoLeadMaxAggregateInputType
  }

  export type DemoLeadGroupByOutputType = {
    id: string
    schoolName: string
    contactName: string
    phone: string
    email: string
    message: string
    createdAt: Date
    _count: DemoLeadCountAggregateOutputType | null
    _min: DemoLeadMinAggregateOutputType | null
    _max: DemoLeadMaxAggregateOutputType | null
  }

  type GetDemoLeadGroupByPayload<T extends DemoLeadGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DemoLeadGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DemoLeadGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DemoLeadGroupByOutputType[P]>
            : GetScalarType<T[P], DemoLeadGroupByOutputType[P]>
        }
      >
    >


  export type DemoLeadSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    schoolName?: boolean
    contactName?: boolean
    phone?: boolean
    email?: boolean
    message?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["demoLead"]>

  export type DemoLeadSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    schoolName?: boolean
    contactName?: boolean
    phone?: boolean
    email?: boolean
    message?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["demoLead"]>

  export type DemoLeadSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    schoolName?: boolean
    contactName?: boolean
    phone?: boolean
    email?: boolean
    message?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["demoLead"]>

  export type DemoLeadSelectScalar = {
    id?: boolean
    schoolName?: boolean
    contactName?: boolean
    phone?: boolean
    email?: boolean
    message?: boolean
    createdAt?: boolean
  }

  export type DemoLeadOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "schoolName" | "contactName" | "phone" | "email" | "message" | "createdAt", ExtArgs["result"]["demoLead"]>

  export type $DemoLeadPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DemoLead"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      schoolName: string
      contactName: string
      phone: string
      email: string
      message: string
      createdAt: Date
    }, ExtArgs["result"]["demoLead"]>
    composites: {}
  }

  type DemoLeadGetPayload<S extends boolean | null | undefined | DemoLeadDefaultArgs> = $Result.GetResult<Prisma.$DemoLeadPayload, S>

  type DemoLeadCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DemoLeadFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DemoLeadCountAggregateInputType | true
    }

  export interface DemoLeadDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DemoLead'], meta: { name: 'DemoLead' } }
    /**
     * Find zero or one DemoLead that matches the filter.
     * @param {DemoLeadFindUniqueArgs} args - Arguments to find a DemoLead
     * @example
     * // Get one DemoLead
     * const demoLead = await prisma.demoLead.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DemoLeadFindUniqueArgs>(args: SelectSubset<T, DemoLeadFindUniqueArgs<ExtArgs>>): Prisma__DemoLeadClient<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DemoLead that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DemoLeadFindUniqueOrThrowArgs} args - Arguments to find a DemoLead
     * @example
     * // Get one DemoLead
     * const demoLead = await prisma.demoLead.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DemoLeadFindUniqueOrThrowArgs>(args: SelectSubset<T, DemoLeadFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DemoLeadClient<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DemoLead that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemoLeadFindFirstArgs} args - Arguments to find a DemoLead
     * @example
     * // Get one DemoLead
     * const demoLead = await prisma.demoLead.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DemoLeadFindFirstArgs>(args?: SelectSubset<T, DemoLeadFindFirstArgs<ExtArgs>>): Prisma__DemoLeadClient<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DemoLead that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemoLeadFindFirstOrThrowArgs} args - Arguments to find a DemoLead
     * @example
     * // Get one DemoLead
     * const demoLead = await prisma.demoLead.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DemoLeadFindFirstOrThrowArgs>(args?: SelectSubset<T, DemoLeadFindFirstOrThrowArgs<ExtArgs>>): Prisma__DemoLeadClient<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DemoLeads that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemoLeadFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DemoLeads
     * const demoLeads = await prisma.demoLead.findMany()
     * 
     * // Get first 10 DemoLeads
     * const demoLeads = await prisma.demoLead.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const demoLeadWithIdOnly = await prisma.demoLead.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DemoLeadFindManyArgs>(args?: SelectSubset<T, DemoLeadFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DemoLead.
     * @param {DemoLeadCreateArgs} args - Arguments to create a DemoLead.
     * @example
     * // Create one DemoLead
     * const DemoLead = await prisma.demoLead.create({
     *   data: {
     *     // ... data to create a DemoLead
     *   }
     * })
     * 
     */
    create<T extends DemoLeadCreateArgs>(args: SelectSubset<T, DemoLeadCreateArgs<ExtArgs>>): Prisma__DemoLeadClient<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DemoLeads.
     * @param {DemoLeadCreateManyArgs} args - Arguments to create many DemoLeads.
     * @example
     * // Create many DemoLeads
     * const demoLead = await prisma.demoLead.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DemoLeadCreateManyArgs>(args?: SelectSubset<T, DemoLeadCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DemoLeads and returns the data saved in the database.
     * @param {DemoLeadCreateManyAndReturnArgs} args - Arguments to create many DemoLeads.
     * @example
     * // Create many DemoLeads
     * const demoLead = await prisma.demoLead.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DemoLeads and only return the `id`
     * const demoLeadWithIdOnly = await prisma.demoLead.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DemoLeadCreateManyAndReturnArgs>(args?: SelectSubset<T, DemoLeadCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DemoLead.
     * @param {DemoLeadDeleteArgs} args - Arguments to delete one DemoLead.
     * @example
     * // Delete one DemoLead
     * const DemoLead = await prisma.demoLead.delete({
     *   where: {
     *     // ... filter to delete one DemoLead
     *   }
     * })
     * 
     */
    delete<T extends DemoLeadDeleteArgs>(args: SelectSubset<T, DemoLeadDeleteArgs<ExtArgs>>): Prisma__DemoLeadClient<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DemoLead.
     * @param {DemoLeadUpdateArgs} args - Arguments to update one DemoLead.
     * @example
     * // Update one DemoLead
     * const demoLead = await prisma.demoLead.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DemoLeadUpdateArgs>(args: SelectSubset<T, DemoLeadUpdateArgs<ExtArgs>>): Prisma__DemoLeadClient<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DemoLeads.
     * @param {DemoLeadDeleteManyArgs} args - Arguments to filter DemoLeads to delete.
     * @example
     * // Delete a few DemoLeads
     * const { count } = await prisma.demoLead.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DemoLeadDeleteManyArgs>(args?: SelectSubset<T, DemoLeadDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DemoLeads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemoLeadUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DemoLeads
     * const demoLead = await prisma.demoLead.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DemoLeadUpdateManyArgs>(args: SelectSubset<T, DemoLeadUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DemoLeads and returns the data updated in the database.
     * @param {DemoLeadUpdateManyAndReturnArgs} args - Arguments to update many DemoLeads.
     * @example
     * // Update many DemoLeads
     * const demoLead = await prisma.demoLead.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DemoLeads and only return the `id`
     * const demoLeadWithIdOnly = await prisma.demoLead.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DemoLeadUpdateManyAndReturnArgs>(args: SelectSubset<T, DemoLeadUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DemoLead.
     * @param {DemoLeadUpsertArgs} args - Arguments to update or create a DemoLead.
     * @example
     * // Update or create a DemoLead
     * const demoLead = await prisma.demoLead.upsert({
     *   create: {
     *     // ... data to create a DemoLead
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DemoLead we want to update
     *   }
     * })
     */
    upsert<T extends DemoLeadUpsertArgs>(args: SelectSubset<T, DemoLeadUpsertArgs<ExtArgs>>): Prisma__DemoLeadClient<$Result.GetResult<Prisma.$DemoLeadPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DemoLeads.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemoLeadCountArgs} args - Arguments to filter DemoLeads to count.
     * @example
     * // Count the number of DemoLeads
     * const count = await prisma.demoLead.count({
     *   where: {
     *     // ... the filter for the DemoLeads we want to count
     *   }
     * })
    **/
    count<T extends DemoLeadCountArgs>(
      args?: Subset<T, DemoLeadCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DemoLeadCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DemoLead.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemoLeadAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DemoLeadAggregateArgs>(args: Subset<T, DemoLeadAggregateArgs>): Prisma.PrismaPromise<GetDemoLeadAggregateType<T>>

    /**
     * Group by DemoLead.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemoLeadGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DemoLeadGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DemoLeadGroupByArgs['orderBy'] }
        : { orderBy?: DemoLeadGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DemoLeadGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDemoLeadGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DemoLead model
   */
  readonly fields: DemoLeadFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DemoLead.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DemoLeadClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DemoLead model
   */
  interface DemoLeadFieldRefs {
    readonly id: FieldRef<"DemoLead", 'String'>
    readonly schoolName: FieldRef<"DemoLead", 'String'>
    readonly contactName: FieldRef<"DemoLead", 'String'>
    readonly phone: FieldRef<"DemoLead", 'String'>
    readonly email: FieldRef<"DemoLead", 'String'>
    readonly message: FieldRef<"DemoLead", 'String'>
    readonly createdAt: FieldRef<"DemoLead", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DemoLead findUnique
   */
  export type DemoLeadFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * Filter, which DemoLead to fetch.
     */
    where: DemoLeadWhereUniqueInput
  }

  /**
   * DemoLead findUniqueOrThrow
   */
  export type DemoLeadFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * Filter, which DemoLead to fetch.
     */
    where: DemoLeadWhereUniqueInput
  }

  /**
   * DemoLead findFirst
   */
  export type DemoLeadFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * Filter, which DemoLead to fetch.
     */
    where?: DemoLeadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemoLeads to fetch.
     */
    orderBy?: DemoLeadOrderByWithRelationInput | DemoLeadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DemoLeads.
     */
    cursor?: DemoLeadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemoLeads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemoLeads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DemoLeads.
     */
    distinct?: DemoLeadScalarFieldEnum | DemoLeadScalarFieldEnum[]
  }

  /**
   * DemoLead findFirstOrThrow
   */
  export type DemoLeadFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * Filter, which DemoLead to fetch.
     */
    where?: DemoLeadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemoLeads to fetch.
     */
    orderBy?: DemoLeadOrderByWithRelationInput | DemoLeadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DemoLeads.
     */
    cursor?: DemoLeadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemoLeads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemoLeads.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DemoLeads.
     */
    distinct?: DemoLeadScalarFieldEnum | DemoLeadScalarFieldEnum[]
  }

  /**
   * DemoLead findMany
   */
  export type DemoLeadFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * Filter, which DemoLeads to fetch.
     */
    where?: DemoLeadWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemoLeads to fetch.
     */
    orderBy?: DemoLeadOrderByWithRelationInput | DemoLeadOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DemoLeads.
     */
    cursor?: DemoLeadWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemoLeads from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemoLeads.
     */
    skip?: number
    distinct?: DemoLeadScalarFieldEnum | DemoLeadScalarFieldEnum[]
  }

  /**
   * DemoLead create
   */
  export type DemoLeadCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * The data needed to create a DemoLead.
     */
    data: XOR<DemoLeadCreateInput, DemoLeadUncheckedCreateInput>
  }

  /**
   * DemoLead createMany
   */
  export type DemoLeadCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DemoLeads.
     */
    data: DemoLeadCreateManyInput | DemoLeadCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DemoLead createManyAndReturn
   */
  export type DemoLeadCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * The data used to create many DemoLeads.
     */
    data: DemoLeadCreateManyInput | DemoLeadCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DemoLead update
   */
  export type DemoLeadUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * The data needed to update a DemoLead.
     */
    data: XOR<DemoLeadUpdateInput, DemoLeadUncheckedUpdateInput>
    /**
     * Choose, which DemoLead to update.
     */
    where: DemoLeadWhereUniqueInput
  }

  /**
   * DemoLead updateMany
   */
  export type DemoLeadUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DemoLeads.
     */
    data: XOR<DemoLeadUpdateManyMutationInput, DemoLeadUncheckedUpdateManyInput>
    /**
     * Filter which DemoLeads to update
     */
    where?: DemoLeadWhereInput
    /**
     * Limit how many DemoLeads to update.
     */
    limit?: number
  }

  /**
   * DemoLead updateManyAndReturn
   */
  export type DemoLeadUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * The data used to update DemoLeads.
     */
    data: XOR<DemoLeadUpdateManyMutationInput, DemoLeadUncheckedUpdateManyInput>
    /**
     * Filter which DemoLeads to update
     */
    where?: DemoLeadWhereInput
    /**
     * Limit how many DemoLeads to update.
     */
    limit?: number
  }

  /**
   * DemoLead upsert
   */
  export type DemoLeadUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * The filter to search for the DemoLead to update in case it exists.
     */
    where: DemoLeadWhereUniqueInput
    /**
     * In case the DemoLead found by the `where` argument doesn't exist, create a new DemoLead with this data.
     */
    create: XOR<DemoLeadCreateInput, DemoLeadUncheckedCreateInput>
    /**
     * In case the DemoLead was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DemoLeadUpdateInput, DemoLeadUncheckedUpdateInput>
  }

  /**
   * DemoLead delete
   */
  export type DemoLeadDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
    /**
     * Filter which DemoLead to delete.
     */
    where: DemoLeadWhereUniqueInput
  }

  /**
   * DemoLead deleteMany
   */
  export type DemoLeadDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DemoLeads to delete
     */
    where?: DemoLeadWhereInput
    /**
     * Limit how many DemoLeads to delete.
     */
    limit?: number
  }

  /**
   * DemoLead without action
   */
  export type DemoLeadDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemoLead
     */
    select?: DemoLeadSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemoLead
     */
    omit?: DemoLeadOmit<ExtArgs> | null
  }


  /**
   * Model BillingAuditLog
   */

  export type AggregateBillingAuditLog = {
    _count: BillingAuditLogCountAggregateOutputType | null
    _min: BillingAuditLogMinAggregateOutputType | null
    _max: BillingAuditLogMaxAggregateOutputType | null
  }

  export type BillingAuditLogMinAggregateOutputType = {
    id: string | null
    actorType: string | null
    actorId: string | null
    action: string | null
    entityType: string | null
    entityId: string | null
    createdAt: Date | null
  }

  export type BillingAuditLogMaxAggregateOutputType = {
    id: string | null
    actorType: string | null
    actorId: string | null
    action: string | null
    entityType: string | null
    entityId: string | null
    createdAt: Date | null
  }

  export type BillingAuditLogCountAggregateOutputType = {
    id: number
    actorType: number
    actorId: number
    action: number
    entityType: number
    entityId: number
    payloadJson: number
    createdAt: number
    _all: number
  }


  export type BillingAuditLogMinAggregateInputType = {
    id?: true
    actorType?: true
    actorId?: true
    action?: true
    entityType?: true
    entityId?: true
    createdAt?: true
  }

  export type BillingAuditLogMaxAggregateInputType = {
    id?: true
    actorType?: true
    actorId?: true
    action?: true
    entityType?: true
    entityId?: true
    createdAt?: true
  }

  export type BillingAuditLogCountAggregateInputType = {
    id?: true
    actorType?: true
    actorId?: true
    action?: true
    entityType?: true
    entityId?: true
    payloadJson?: true
    createdAt?: true
    _all?: true
  }

  export type BillingAuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BillingAuditLog to aggregate.
     */
    where?: BillingAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillingAuditLogs to fetch.
     */
    orderBy?: BillingAuditLogOrderByWithRelationInput | BillingAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BillingAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillingAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillingAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BillingAuditLogs
    **/
    _count?: true | BillingAuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BillingAuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BillingAuditLogMaxAggregateInputType
  }

  export type GetBillingAuditLogAggregateType<T extends BillingAuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateBillingAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBillingAuditLog[P]>
      : GetScalarType<T[P], AggregateBillingAuditLog[P]>
  }




  export type BillingAuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BillingAuditLogWhereInput
    orderBy?: BillingAuditLogOrderByWithAggregationInput | BillingAuditLogOrderByWithAggregationInput[]
    by: BillingAuditLogScalarFieldEnum[] | BillingAuditLogScalarFieldEnum
    having?: BillingAuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BillingAuditLogCountAggregateInputType | true
    _min?: BillingAuditLogMinAggregateInputType
    _max?: BillingAuditLogMaxAggregateInputType
  }

  export type BillingAuditLogGroupByOutputType = {
    id: string
    actorType: string
    actorId: string | null
    action: string
    entityType: string
    entityId: string | null
    payloadJson: JsonValue
    createdAt: Date
    _count: BillingAuditLogCountAggregateOutputType | null
    _min: BillingAuditLogMinAggregateOutputType | null
    _max: BillingAuditLogMaxAggregateOutputType | null
  }

  type GetBillingAuditLogGroupByPayload<T extends BillingAuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BillingAuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BillingAuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BillingAuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], BillingAuditLogGroupByOutputType[P]>
        }
      >
    >


  export type BillingAuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    actorType?: boolean
    actorId?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    payloadJson?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["billingAuditLog"]>

  export type BillingAuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    actorType?: boolean
    actorId?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    payloadJson?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["billingAuditLog"]>

  export type BillingAuditLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    actorType?: boolean
    actorId?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    payloadJson?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["billingAuditLog"]>

  export type BillingAuditLogSelectScalar = {
    id?: boolean
    actorType?: boolean
    actorId?: boolean
    action?: boolean
    entityType?: boolean
    entityId?: boolean
    payloadJson?: boolean
    createdAt?: boolean
  }

  export type BillingAuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "actorType" | "actorId" | "action" | "entityType" | "entityId" | "payloadJson" | "createdAt", ExtArgs["result"]["billingAuditLog"]>

  export type $BillingAuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BillingAuditLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      actorType: string
      actorId: string | null
      action: string
      entityType: string
      entityId: string | null
      payloadJson: Prisma.JsonValue
      createdAt: Date
    }, ExtArgs["result"]["billingAuditLog"]>
    composites: {}
  }

  type BillingAuditLogGetPayload<S extends boolean | null | undefined | BillingAuditLogDefaultArgs> = $Result.GetResult<Prisma.$BillingAuditLogPayload, S>

  type BillingAuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BillingAuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BillingAuditLogCountAggregateInputType | true
    }

  export interface BillingAuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BillingAuditLog'], meta: { name: 'BillingAuditLog' } }
    /**
     * Find zero or one BillingAuditLog that matches the filter.
     * @param {BillingAuditLogFindUniqueArgs} args - Arguments to find a BillingAuditLog
     * @example
     * // Get one BillingAuditLog
     * const billingAuditLog = await prisma.billingAuditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BillingAuditLogFindUniqueArgs>(args: SelectSubset<T, BillingAuditLogFindUniqueArgs<ExtArgs>>): Prisma__BillingAuditLogClient<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BillingAuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BillingAuditLogFindUniqueOrThrowArgs} args - Arguments to find a BillingAuditLog
     * @example
     * // Get one BillingAuditLog
     * const billingAuditLog = await prisma.billingAuditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BillingAuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, BillingAuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BillingAuditLogClient<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BillingAuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingAuditLogFindFirstArgs} args - Arguments to find a BillingAuditLog
     * @example
     * // Get one BillingAuditLog
     * const billingAuditLog = await prisma.billingAuditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BillingAuditLogFindFirstArgs>(args?: SelectSubset<T, BillingAuditLogFindFirstArgs<ExtArgs>>): Prisma__BillingAuditLogClient<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BillingAuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingAuditLogFindFirstOrThrowArgs} args - Arguments to find a BillingAuditLog
     * @example
     * // Get one BillingAuditLog
     * const billingAuditLog = await prisma.billingAuditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BillingAuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, BillingAuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__BillingAuditLogClient<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BillingAuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingAuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BillingAuditLogs
     * const billingAuditLogs = await prisma.billingAuditLog.findMany()
     * 
     * // Get first 10 BillingAuditLogs
     * const billingAuditLogs = await prisma.billingAuditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const billingAuditLogWithIdOnly = await prisma.billingAuditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BillingAuditLogFindManyArgs>(args?: SelectSubset<T, BillingAuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BillingAuditLog.
     * @param {BillingAuditLogCreateArgs} args - Arguments to create a BillingAuditLog.
     * @example
     * // Create one BillingAuditLog
     * const BillingAuditLog = await prisma.billingAuditLog.create({
     *   data: {
     *     // ... data to create a BillingAuditLog
     *   }
     * })
     * 
     */
    create<T extends BillingAuditLogCreateArgs>(args: SelectSubset<T, BillingAuditLogCreateArgs<ExtArgs>>): Prisma__BillingAuditLogClient<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BillingAuditLogs.
     * @param {BillingAuditLogCreateManyArgs} args - Arguments to create many BillingAuditLogs.
     * @example
     * // Create many BillingAuditLogs
     * const billingAuditLog = await prisma.billingAuditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BillingAuditLogCreateManyArgs>(args?: SelectSubset<T, BillingAuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BillingAuditLogs and returns the data saved in the database.
     * @param {BillingAuditLogCreateManyAndReturnArgs} args - Arguments to create many BillingAuditLogs.
     * @example
     * // Create many BillingAuditLogs
     * const billingAuditLog = await prisma.billingAuditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BillingAuditLogs and only return the `id`
     * const billingAuditLogWithIdOnly = await prisma.billingAuditLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BillingAuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, BillingAuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BillingAuditLog.
     * @param {BillingAuditLogDeleteArgs} args - Arguments to delete one BillingAuditLog.
     * @example
     * // Delete one BillingAuditLog
     * const BillingAuditLog = await prisma.billingAuditLog.delete({
     *   where: {
     *     // ... filter to delete one BillingAuditLog
     *   }
     * })
     * 
     */
    delete<T extends BillingAuditLogDeleteArgs>(args: SelectSubset<T, BillingAuditLogDeleteArgs<ExtArgs>>): Prisma__BillingAuditLogClient<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BillingAuditLog.
     * @param {BillingAuditLogUpdateArgs} args - Arguments to update one BillingAuditLog.
     * @example
     * // Update one BillingAuditLog
     * const billingAuditLog = await prisma.billingAuditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BillingAuditLogUpdateArgs>(args: SelectSubset<T, BillingAuditLogUpdateArgs<ExtArgs>>): Prisma__BillingAuditLogClient<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BillingAuditLogs.
     * @param {BillingAuditLogDeleteManyArgs} args - Arguments to filter BillingAuditLogs to delete.
     * @example
     * // Delete a few BillingAuditLogs
     * const { count } = await prisma.billingAuditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BillingAuditLogDeleteManyArgs>(args?: SelectSubset<T, BillingAuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BillingAuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingAuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BillingAuditLogs
     * const billingAuditLog = await prisma.billingAuditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BillingAuditLogUpdateManyArgs>(args: SelectSubset<T, BillingAuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BillingAuditLogs and returns the data updated in the database.
     * @param {BillingAuditLogUpdateManyAndReturnArgs} args - Arguments to update many BillingAuditLogs.
     * @example
     * // Update many BillingAuditLogs
     * const billingAuditLog = await prisma.billingAuditLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BillingAuditLogs and only return the `id`
     * const billingAuditLogWithIdOnly = await prisma.billingAuditLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BillingAuditLogUpdateManyAndReturnArgs>(args: SelectSubset<T, BillingAuditLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BillingAuditLog.
     * @param {BillingAuditLogUpsertArgs} args - Arguments to update or create a BillingAuditLog.
     * @example
     * // Update or create a BillingAuditLog
     * const billingAuditLog = await prisma.billingAuditLog.upsert({
     *   create: {
     *     // ... data to create a BillingAuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BillingAuditLog we want to update
     *   }
     * })
     */
    upsert<T extends BillingAuditLogUpsertArgs>(args: SelectSubset<T, BillingAuditLogUpsertArgs<ExtArgs>>): Prisma__BillingAuditLogClient<$Result.GetResult<Prisma.$BillingAuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BillingAuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingAuditLogCountArgs} args - Arguments to filter BillingAuditLogs to count.
     * @example
     * // Count the number of BillingAuditLogs
     * const count = await prisma.billingAuditLog.count({
     *   where: {
     *     // ... the filter for the BillingAuditLogs we want to count
     *   }
     * })
    **/
    count<T extends BillingAuditLogCountArgs>(
      args?: Subset<T, BillingAuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BillingAuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BillingAuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingAuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BillingAuditLogAggregateArgs>(args: Subset<T, BillingAuditLogAggregateArgs>): Prisma.PrismaPromise<GetBillingAuditLogAggregateType<T>>

    /**
     * Group by BillingAuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BillingAuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BillingAuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BillingAuditLogGroupByArgs['orderBy'] }
        : { orderBy?: BillingAuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BillingAuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBillingAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BillingAuditLog model
   */
  readonly fields: BillingAuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BillingAuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BillingAuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BillingAuditLog model
   */
  interface BillingAuditLogFieldRefs {
    readonly id: FieldRef<"BillingAuditLog", 'String'>
    readonly actorType: FieldRef<"BillingAuditLog", 'String'>
    readonly actorId: FieldRef<"BillingAuditLog", 'String'>
    readonly action: FieldRef<"BillingAuditLog", 'String'>
    readonly entityType: FieldRef<"BillingAuditLog", 'String'>
    readonly entityId: FieldRef<"BillingAuditLog", 'String'>
    readonly payloadJson: FieldRef<"BillingAuditLog", 'Json'>
    readonly createdAt: FieldRef<"BillingAuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BillingAuditLog findUnique
   */
  export type BillingAuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * Filter, which BillingAuditLog to fetch.
     */
    where: BillingAuditLogWhereUniqueInput
  }

  /**
   * BillingAuditLog findUniqueOrThrow
   */
  export type BillingAuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * Filter, which BillingAuditLog to fetch.
     */
    where: BillingAuditLogWhereUniqueInput
  }

  /**
   * BillingAuditLog findFirst
   */
  export type BillingAuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * Filter, which BillingAuditLog to fetch.
     */
    where?: BillingAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillingAuditLogs to fetch.
     */
    orderBy?: BillingAuditLogOrderByWithRelationInput | BillingAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BillingAuditLogs.
     */
    cursor?: BillingAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillingAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillingAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BillingAuditLogs.
     */
    distinct?: BillingAuditLogScalarFieldEnum | BillingAuditLogScalarFieldEnum[]
  }

  /**
   * BillingAuditLog findFirstOrThrow
   */
  export type BillingAuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * Filter, which BillingAuditLog to fetch.
     */
    where?: BillingAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillingAuditLogs to fetch.
     */
    orderBy?: BillingAuditLogOrderByWithRelationInput | BillingAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BillingAuditLogs.
     */
    cursor?: BillingAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillingAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillingAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BillingAuditLogs.
     */
    distinct?: BillingAuditLogScalarFieldEnum | BillingAuditLogScalarFieldEnum[]
  }

  /**
   * BillingAuditLog findMany
   */
  export type BillingAuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * Filter, which BillingAuditLogs to fetch.
     */
    where?: BillingAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BillingAuditLogs to fetch.
     */
    orderBy?: BillingAuditLogOrderByWithRelationInput | BillingAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BillingAuditLogs.
     */
    cursor?: BillingAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BillingAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BillingAuditLogs.
     */
    skip?: number
    distinct?: BillingAuditLogScalarFieldEnum | BillingAuditLogScalarFieldEnum[]
  }

  /**
   * BillingAuditLog create
   */
  export type BillingAuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * The data needed to create a BillingAuditLog.
     */
    data: XOR<BillingAuditLogCreateInput, BillingAuditLogUncheckedCreateInput>
  }

  /**
   * BillingAuditLog createMany
   */
  export type BillingAuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BillingAuditLogs.
     */
    data: BillingAuditLogCreateManyInput | BillingAuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BillingAuditLog createManyAndReturn
   */
  export type BillingAuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * The data used to create many BillingAuditLogs.
     */
    data: BillingAuditLogCreateManyInput | BillingAuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BillingAuditLog update
   */
  export type BillingAuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * The data needed to update a BillingAuditLog.
     */
    data: XOR<BillingAuditLogUpdateInput, BillingAuditLogUncheckedUpdateInput>
    /**
     * Choose, which BillingAuditLog to update.
     */
    where: BillingAuditLogWhereUniqueInput
  }

  /**
   * BillingAuditLog updateMany
   */
  export type BillingAuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BillingAuditLogs.
     */
    data: XOR<BillingAuditLogUpdateManyMutationInput, BillingAuditLogUncheckedUpdateManyInput>
    /**
     * Filter which BillingAuditLogs to update
     */
    where?: BillingAuditLogWhereInput
    /**
     * Limit how many BillingAuditLogs to update.
     */
    limit?: number
  }

  /**
   * BillingAuditLog updateManyAndReturn
   */
  export type BillingAuditLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * The data used to update BillingAuditLogs.
     */
    data: XOR<BillingAuditLogUpdateManyMutationInput, BillingAuditLogUncheckedUpdateManyInput>
    /**
     * Filter which BillingAuditLogs to update
     */
    where?: BillingAuditLogWhereInput
    /**
     * Limit how many BillingAuditLogs to update.
     */
    limit?: number
  }

  /**
   * BillingAuditLog upsert
   */
  export type BillingAuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * The filter to search for the BillingAuditLog to update in case it exists.
     */
    where: BillingAuditLogWhereUniqueInput
    /**
     * In case the BillingAuditLog found by the `where` argument doesn't exist, create a new BillingAuditLog with this data.
     */
    create: XOR<BillingAuditLogCreateInput, BillingAuditLogUncheckedCreateInput>
    /**
     * In case the BillingAuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BillingAuditLogUpdateInput, BillingAuditLogUncheckedUpdateInput>
  }

  /**
   * BillingAuditLog delete
   */
  export type BillingAuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
    /**
     * Filter which BillingAuditLog to delete.
     */
    where: BillingAuditLogWhereUniqueInput
  }

  /**
   * BillingAuditLog deleteMany
   */
  export type BillingAuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BillingAuditLogs to delete
     */
    where?: BillingAuditLogWhereInput
    /**
     * Limit how many BillingAuditLogs to delete.
     */
    limit?: number
  }

  /**
   * BillingAuditLog without action
   */
  export type BillingAuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BillingAuditLog
     */
    select?: BillingAuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BillingAuditLog
     */
    omit?: BillingAuditLogOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const PlanScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    nameUr: 'nameUr',
    description: 'description',
    descriptionUr: 'descriptionUr',
    monthlyPricePaisa: 'monthlyPricePaisa',
    annualPricePaisa: 'annualPricePaisa',
    maxStudents: 'maxStudents',
    maxTeachers: 'maxTeachers',
    maxStorageBytes: 'maxStorageBytes',
    trialDays: 'trialDays',
    enabledModules: 'enabledModules',
    isRecommended: 'isRecommended',
    isCustomPricing: 'isCustomPricing',
    isActive: 'isActive',
    sortOrder: 'sortOrder'
  };

  export type PlanScalarFieldEnum = (typeof PlanScalarFieldEnum)[keyof typeof PlanScalarFieldEnum]


  export const PlatformSettingScalarFieldEnum: {
    key: 'key',
    valueJson: 'valueJson',
    updatedAt: 'updatedAt'
  };

  export type PlatformSettingScalarFieldEnum = (typeof PlatformSettingScalarFieldEnum)[keyof typeof PlatformSettingScalarFieldEnum]


  export const CustomerAccountScalarFieldEnum: {
    id: 'id',
    email: 'email',
    fullName: 'fullName',
    phone: 'phone',
    institutionName: 'institutionName',
    slug: 'slug',
    academicMode: 'academicMode',
    defaultLocale: 'defaultLocale',
    createdAt: 'createdAt'
  };

  export type CustomerAccountScalarFieldEnum = (typeof CustomerAccountScalarFieldEnum)[keyof typeof CustomerAccountScalarFieldEnum]


  export const SubscriptionScalarFieldEnum: {
    id: 'id',
    customerId: 'customerId',
    planId: 'planId',
    tenantId: 'tenantId',
    status: 'status',
    billingCycle: 'billingCycle',
    trialEndsAt: 'trialEndsAt',
    currentPeriodEnd: 'currentPeriodEnd',
    acceptedTermsAt: 'acceptedTermsAt',
    portalUrl: 'portalUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SubscriptionScalarFieldEnum = (typeof SubscriptionScalarFieldEnum)[keyof typeof SubscriptionScalarFieldEnum]


  export const BillingPaymentScalarFieldEnum: {
    id: 'id',
    subscriptionId: 'subscriptionId',
    referenceNo: 'referenceNo',
    method: 'method',
    amountPaisa: 'amountPaisa',
    status: 'status',
    gatewayTxnId: 'gatewayTxnId',
    challanProofUrl: 'challanProofUrl',
    challanRefNo: 'challanRefNo',
    verifiedAt: 'verifiedAt',
    createdAt: 'createdAt'
  };

  export type BillingPaymentScalarFieldEnum = (typeof BillingPaymentScalarFieldEnum)[keyof typeof BillingPaymentScalarFieldEnum]


  export const ProvisioningJobScalarFieldEnum: {
    id: 'id',
    subscriptionId: 'subscriptionId',
    idempotencyKey: 'idempotencyKey',
    status: 'status',
    attempts: 'attempts',
    lastError: 'lastError',
    nextRetryAt: 'nextRetryAt',
    tenantId: 'tenantId',
    portalUrl: 'portalUrl',
    completedAt: 'completedAt',
    createdAt: 'createdAt'
  };

  export type ProvisioningJobScalarFieldEnum = (typeof ProvisioningJobScalarFieldEnum)[keyof typeof ProvisioningJobScalarFieldEnum]


  export const DemoLeadScalarFieldEnum: {
    id: 'id',
    schoolName: 'schoolName',
    contactName: 'contactName',
    phone: 'phone',
    email: 'email',
    message: 'message',
    createdAt: 'createdAt'
  };

  export type DemoLeadScalarFieldEnum = (typeof DemoLeadScalarFieldEnum)[keyof typeof DemoLeadScalarFieldEnum]


  export const BillingAuditLogScalarFieldEnum: {
    id: 'id',
    actorType: 'actorType',
    actorId: 'actorId',
    action: 'action',
    entityType: 'entityType',
    entityId: 'entityId',
    payloadJson: 'payloadJson',
    createdAt: 'createdAt'
  };

  export type BillingAuditLogScalarFieldEnum = (typeof BillingAuditLogScalarFieldEnum)[keyof typeof BillingAuditLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'SubscriptionStatus'
   */
  export type EnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus'>
    


  /**
   * Reference to a field of type 'SubscriptionStatus[]'
   */
  export type ListEnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus[]'>
    


  /**
   * Reference to a field of type 'BillingCycle'
   */
  export type EnumBillingCycleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BillingCycle'>
    


  /**
   * Reference to a field of type 'BillingCycle[]'
   */
  export type ListEnumBillingCycleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BillingCycle[]'>
    


  /**
   * Reference to a field of type 'PaymentMethod'
   */
  export type EnumPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentMethod'>
    


  /**
   * Reference to a field of type 'PaymentMethod[]'
   */
  export type ListEnumPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentMethod[]'>
    


  /**
   * Reference to a field of type 'BillingPaymentStatus'
   */
  export type EnumBillingPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BillingPaymentStatus'>
    


  /**
   * Reference to a field of type 'BillingPaymentStatus[]'
   */
  export type ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BillingPaymentStatus[]'>
    


  /**
   * Reference to a field of type 'ProvisioningStatus'
   */
  export type EnumProvisioningStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProvisioningStatus'>
    


  /**
   * Reference to a field of type 'ProvisioningStatus[]'
   */
  export type ListEnumProvisioningStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProvisioningStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type PlanWhereInput = {
    AND?: PlanWhereInput | PlanWhereInput[]
    OR?: PlanWhereInput[]
    NOT?: PlanWhereInput | PlanWhereInput[]
    id?: UuidFilter<"Plan"> | string
    code?: StringFilter<"Plan"> | string
    name?: StringFilter<"Plan"> | string
    nameUr?: StringFilter<"Plan"> | string
    description?: StringFilter<"Plan"> | string
    descriptionUr?: StringFilter<"Plan"> | string
    monthlyPricePaisa?: IntFilter<"Plan"> | number
    annualPricePaisa?: IntFilter<"Plan"> | number
    maxStudents?: IntFilter<"Plan"> | number
    maxTeachers?: IntFilter<"Plan"> | number
    maxStorageBytes?: BigIntFilter<"Plan"> | bigint | number
    trialDays?: IntFilter<"Plan"> | number
    enabledModules?: JsonFilter<"Plan">
    isRecommended?: BoolFilter<"Plan"> | boolean
    isCustomPricing?: BoolFilter<"Plan"> | boolean
    isActive?: BoolFilter<"Plan"> | boolean
    sortOrder?: IntFilter<"Plan"> | number
    subscriptions?: SubscriptionListRelationFilter
  }

  export type PlanOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameUr?: SortOrder
    description?: SortOrder
    descriptionUr?: SortOrder
    monthlyPricePaisa?: SortOrder
    annualPricePaisa?: SortOrder
    maxStudents?: SortOrder
    maxTeachers?: SortOrder
    maxStorageBytes?: SortOrder
    trialDays?: SortOrder
    enabledModules?: SortOrder
    isRecommended?: SortOrder
    isCustomPricing?: SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
    subscriptions?: SubscriptionOrderByRelationAggregateInput
  }

  export type PlanWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: PlanWhereInput | PlanWhereInput[]
    OR?: PlanWhereInput[]
    NOT?: PlanWhereInput | PlanWhereInput[]
    name?: StringFilter<"Plan"> | string
    nameUr?: StringFilter<"Plan"> | string
    description?: StringFilter<"Plan"> | string
    descriptionUr?: StringFilter<"Plan"> | string
    monthlyPricePaisa?: IntFilter<"Plan"> | number
    annualPricePaisa?: IntFilter<"Plan"> | number
    maxStudents?: IntFilter<"Plan"> | number
    maxTeachers?: IntFilter<"Plan"> | number
    maxStorageBytes?: BigIntFilter<"Plan"> | bigint | number
    trialDays?: IntFilter<"Plan"> | number
    enabledModules?: JsonFilter<"Plan">
    isRecommended?: BoolFilter<"Plan"> | boolean
    isCustomPricing?: BoolFilter<"Plan"> | boolean
    isActive?: BoolFilter<"Plan"> | boolean
    sortOrder?: IntFilter<"Plan"> | number
    subscriptions?: SubscriptionListRelationFilter
  }, "id" | "code">

  export type PlanOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameUr?: SortOrder
    description?: SortOrder
    descriptionUr?: SortOrder
    monthlyPricePaisa?: SortOrder
    annualPricePaisa?: SortOrder
    maxStudents?: SortOrder
    maxTeachers?: SortOrder
    maxStorageBytes?: SortOrder
    trialDays?: SortOrder
    enabledModules?: SortOrder
    isRecommended?: SortOrder
    isCustomPricing?: SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
    _count?: PlanCountOrderByAggregateInput
    _avg?: PlanAvgOrderByAggregateInput
    _max?: PlanMaxOrderByAggregateInput
    _min?: PlanMinOrderByAggregateInput
    _sum?: PlanSumOrderByAggregateInput
  }

  export type PlanScalarWhereWithAggregatesInput = {
    AND?: PlanScalarWhereWithAggregatesInput | PlanScalarWhereWithAggregatesInput[]
    OR?: PlanScalarWhereWithAggregatesInput[]
    NOT?: PlanScalarWhereWithAggregatesInput | PlanScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Plan"> | string
    code?: StringWithAggregatesFilter<"Plan"> | string
    name?: StringWithAggregatesFilter<"Plan"> | string
    nameUr?: StringWithAggregatesFilter<"Plan"> | string
    description?: StringWithAggregatesFilter<"Plan"> | string
    descriptionUr?: StringWithAggregatesFilter<"Plan"> | string
    monthlyPricePaisa?: IntWithAggregatesFilter<"Plan"> | number
    annualPricePaisa?: IntWithAggregatesFilter<"Plan"> | number
    maxStudents?: IntWithAggregatesFilter<"Plan"> | number
    maxTeachers?: IntWithAggregatesFilter<"Plan"> | number
    maxStorageBytes?: BigIntWithAggregatesFilter<"Plan"> | bigint | number
    trialDays?: IntWithAggregatesFilter<"Plan"> | number
    enabledModules?: JsonWithAggregatesFilter<"Plan">
    isRecommended?: BoolWithAggregatesFilter<"Plan"> | boolean
    isCustomPricing?: BoolWithAggregatesFilter<"Plan"> | boolean
    isActive?: BoolWithAggregatesFilter<"Plan"> | boolean
    sortOrder?: IntWithAggregatesFilter<"Plan"> | number
  }

  export type PlatformSettingWhereInput = {
    AND?: PlatformSettingWhereInput | PlatformSettingWhereInput[]
    OR?: PlatformSettingWhereInput[]
    NOT?: PlatformSettingWhereInput | PlatformSettingWhereInput[]
    key?: StringFilter<"PlatformSetting"> | string
    valueJson?: JsonFilter<"PlatformSetting">
    updatedAt?: DateTimeFilter<"PlatformSetting"> | Date | string
  }

  export type PlatformSettingOrderByWithRelationInput = {
    key?: SortOrder
    valueJson?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlatformSettingWhereUniqueInput = Prisma.AtLeast<{
    key?: string
    AND?: PlatformSettingWhereInput | PlatformSettingWhereInput[]
    OR?: PlatformSettingWhereInput[]
    NOT?: PlatformSettingWhereInput | PlatformSettingWhereInput[]
    valueJson?: JsonFilter<"PlatformSetting">
    updatedAt?: DateTimeFilter<"PlatformSetting"> | Date | string
  }, "key">

  export type PlatformSettingOrderByWithAggregationInput = {
    key?: SortOrder
    valueJson?: SortOrder
    updatedAt?: SortOrder
    _count?: PlatformSettingCountOrderByAggregateInput
    _max?: PlatformSettingMaxOrderByAggregateInput
    _min?: PlatformSettingMinOrderByAggregateInput
  }

  export type PlatformSettingScalarWhereWithAggregatesInput = {
    AND?: PlatformSettingScalarWhereWithAggregatesInput | PlatformSettingScalarWhereWithAggregatesInput[]
    OR?: PlatformSettingScalarWhereWithAggregatesInput[]
    NOT?: PlatformSettingScalarWhereWithAggregatesInput | PlatformSettingScalarWhereWithAggregatesInput[]
    key?: StringWithAggregatesFilter<"PlatformSetting"> | string
    valueJson?: JsonWithAggregatesFilter<"PlatformSetting">
    updatedAt?: DateTimeWithAggregatesFilter<"PlatformSetting"> | Date | string
  }

  export type CustomerAccountWhereInput = {
    AND?: CustomerAccountWhereInput | CustomerAccountWhereInput[]
    OR?: CustomerAccountWhereInput[]
    NOT?: CustomerAccountWhereInput | CustomerAccountWhereInput[]
    id?: UuidFilter<"CustomerAccount"> | string
    email?: StringFilter<"CustomerAccount"> | string
    fullName?: StringFilter<"CustomerAccount"> | string
    phone?: StringNullableFilter<"CustomerAccount"> | string | null
    institutionName?: StringFilter<"CustomerAccount"> | string
    slug?: StringFilter<"CustomerAccount"> | string
    academicMode?: StringFilter<"CustomerAccount"> | string
    defaultLocale?: StringFilter<"CustomerAccount"> | string
    createdAt?: DateTimeFilter<"CustomerAccount"> | Date | string
    subscriptions?: SubscriptionListRelationFilter
  }

  export type CustomerAccountOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrderInput | SortOrder
    institutionName?: SortOrder
    slug?: SortOrder
    academicMode?: SortOrder
    defaultLocale?: SortOrder
    createdAt?: SortOrder
    subscriptions?: SubscriptionOrderByRelationAggregateInput
  }

  export type CustomerAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: CustomerAccountWhereInput | CustomerAccountWhereInput[]
    OR?: CustomerAccountWhereInput[]
    NOT?: CustomerAccountWhereInput | CustomerAccountWhereInput[]
    email?: StringFilter<"CustomerAccount"> | string
    fullName?: StringFilter<"CustomerAccount"> | string
    phone?: StringNullableFilter<"CustomerAccount"> | string | null
    institutionName?: StringFilter<"CustomerAccount"> | string
    academicMode?: StringFilter<"CustomerAccount"> | string
    defaultLocale?: StringFilter<"CustomerAccount"> | string
    createdAt?: DateTimeFilter<"CustomerAccount"> | Date | string
    subscriptions?: SubscriptionListRelationFilter
  }, "id" | "slug">

  export type CustomerAccountOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrderInput | SortOrder
    institutionName?: SortOrder
    slug?: SortOrder
    academicMode?: SortOrder
    defaultLocale?: SortOrder
    createdAt?: SortOrder
    _count?: CustomerAccountCountOrderByAggregateInput
    _max?: CustomerAccountMaxOrderByAggregateInput
    _min?: CustomerAccountMinOrderByAggregateInput
  }

  export type CustomerAccountScalarWhereWithAggregatesInput = {
    AND?: CustomerAccountScalarWhereWithAggregatesInput | CustomerAccountScalarWhereWithAggregatesInput[]
    OR?: CustomerAccountScalarWhereWithAggregatesInput[]
    NOT?: CustomerAccountScalarWhereWithAggregatesInput | CustomerAccountScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"CustomerAccount"> | string
    email?: StringWithAggregatesFilter<"CustomerAccount"> | string
    fullName?: StringWithAggregatesFilter<"CustomerAccount"> | string
    phone?: StringNullableWithAggregatesFilter<"CustomerAccount"> | string | null
    institutionName?: StringWithAggregatesFilter<"CustomerAccount"> | string
    slug?: StringWithAggregatesFilter<"CustomerAccount"> | string
    academicMode?: StringWithAggregatesFilter<"CustomerAccount"> | string
    defaultLocale?: StringWithAggregatesFilter<"CustomerAccount"> | string
    createdAt?: DateTimeWithAggregatesFilter<"CustomerAccount"> | Date | string
  }

  export type SubscriptionWhereInput = {
    AND?: SubscriptionWhereInput | SubscriptionWhereInput[]
    OR?: SubscriptionWhereInput[]
    NOT?: SubscriptionWhereInput | SubscriptionWhereInput[]
    id?: UuidFilter<"Subscription"> | string
    customerId?: UuidFilter<"Subscription"> | string
    planId?: UuidFilter<"Subscription"> | string
    tenantId?: UuidNullableFilter<"Subscription"> | string | null
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFilter<"Subscription"> | $Enums.BillingCycle
    trialEndsAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    currentPeriodEnd?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    acceptedTermsAt?: DateTimeFilter<"Subscription"> | Date | string
    portalUrl?: StringNullableFilter<"Subscription"> | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
    customer?: XOR<CustomerAccountScalarRelationFilter, CustomerAccountWhereInput>
    plan?: XOR<PlanScalarRelationFilter, PlanWhereInput>
    payments?: BillingPaymentListRelationFilter
    provisioningJob?: XOR<ProvisioningJobNullableScalarRelationFilter, ProvisioningJobWhereInput> | null
  }

  export type SubscriptionOrderByWithRelationInput = {
    id?: SortOrder
    customerId?: SortOrder
    planId?: SortOrder
    tenantId?: SortOrderInput | SortOrder
    status?: SortOrder
    billingCycle?: SortOrder
    trialEndsAt?: SortOrderInput | SortOrder
    currentPeriodEnd?: SortOrderInput | SortOrder
    acceptedTermsAt?: SortOrder
    portalUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    customer?: CustomerAccountOrderByWithRelationInput
    plan?: PlanOrderByWithRelationInput
    payments?: BillingPaymentOrderByRelationAggregateInput
    provisioningJob?: ProvisioningJobOrderByWithRelationInput
  }

  export type SubscriptionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SubscriptionWhereInput | SubscriptionWhereInput[]
    OR?: SubscriptionWhereInput[]
    NOT?: SubscriptionWhereInput | SubscriptionWhereInput[]
    customerId?: UuidFilter<"Subscription"> | string
    planId?: UuidFilter<"Subscription"> | string
    tenantId?: UuidNullableFilter<"Subscription"> | string | null
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFilter<"Subscription"> | $Enums.BillingCycle
    trialEndsAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    currentPeriodEnd?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    acceptedTermsAt?: DateTimeFilter<"Subscription"> | Date | string
    portalUrl?: StringNullableFilter<"Subscription"> | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
    customer?: XOR<CustomerAccountScalarRelationFilter, CustomerAccountWhereInput>
    plan?: XOR<PlanScalarRelationFilter, PlanWhereInput>
    payments?: BillingPaymentListRelationFilter
    provisioningJob?: XOR<ProvisioningJobNullableScalarRelationFilter, ProvisioningJobWhereInput> | null
  }, "id">

  export type SubscriptionOrderByWithAggregationInput = {
    id?: SortOrder
    customerId?: SortOrder
    planId?: SortOrder
    tenantId?: SortOrderInput | SortOrder
    status?: SortOrder
    billingCycle?: SortOrder
    trialEndsAt?: SortOrderInput | SortOrder
    currentPeriodEnd?: SortOrderInput | SortOrder
    acceptedTermsAt?: SortOrder
    portalUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SubscriptionCountOrderByAggregateInput
    _max?: SubscriptionMaxOrderByAggregateInput
    _min?: SubscriptionMinOrderByAggregateInput
  }

  export type SubscriptionScalarWhereWithAggregatesInput = {
    AND?: SubscriptionScalarWhereWithAggregatesInput | SubscriptionScalarWhereWithAggregatesInput[]
    OR?: SubscriptionScalarWhereWithAggregatesInput[]
    NOT?: SubscriptionScalarWhereWithAggregatesInput | SubscriptionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Subscription"> | string
    customerId?: UuidWithAggregatesFilter<"Subscription"> | string
    planId?: UuidWithAggregatesFilter<"Subscription"> | string
    tenantId?: UuidNullableWithAggregatesFilter<"Subscription"> | string | null
    status?: EnumSubscriptionStatusWithAggregatesFilter<"Subscription"> | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleWithAggregatesFilter<"Subscription"> | $Enums.BillingCycle
    trialEndsAt?: DateTimeNullableWithAggregatesFilter<"Subscription"> | Date | string | null
    currentPeriodEnd?: DateTimeNullableWithAggregatesFilter<"Subscription"> | Date | string | null
    acceptedTermsAt?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
    portalUrl?: StringNullableWithAggregatesFilter<"Subscription"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
  }

  export type BillingPaymentWhereInput = {
    AND?: BillingPaymentWhereInput | BillingPaymentWhereInput[]
    OR?: BillingPaymentWhereInput[]
    NOT?: BillingPaymentWhereInput | BillingPaymentWhereInput[]
    id?: UuidFilter<"BillingPayment"> | string
    subscriptionId?: UuidFilter<"BillingPayment"> | string
    referenceNo?: StringFilter<"BillingPayment"> | string
    method?: EnumPaymentMethodFilter<"BillingPayment"> | $Enums.PaymentMethod
    amountPaisa?: IntFilter<"BillingPayment"> | number
    status?: EnumBillingPaymentStatusFilter<"BillingPayment"> | $Enums.BillingPaymentStatus
    gatewayTxnId?: StringNullableFilter<"BillingPayment"> | string | null
    challanProofUrl?: StringNullableFilter<"BillingPayment"> | string | null
    challanRefNo?: StringNullableFilter<"BillingPayment"> | string | null
    verifiedAt?: DateTimeNullableFilter<"BillingPayment"> | Date | string | null
    createdAt?: DateTimeFilter<"BillingPayment"> | Date | string
    subscription?: XOR<SubscriptionScalarRelationFilter, SubscriptionWhereInput>
  }

  export type BillingPaymentOrderByWithRelationInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    referenceNo?: SortOrder
    method?: SortOrder
    amountPaisa?: SortOrder
    status?: SortOrder
    gatewayTxnId?: SortOrderInput | SortOrder
    challanProofUrl?: SortOrderInput | SortOrder
    challanRefNo?: SortOrderInput | SortOrder
    verifiedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    subscription?: SubscriptionOrderByWithRelationInput
  }

  export type BillingPaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    referenceNo?: string
    gatewayTxnId?: string
    AND?: BillingPaymentWhereInput | BillingPaymentWhereInput[]
    OR?: BillingPaymentWhereInput[]
    NOT?: BillingPaymentWhereInput | BillingPaymentWhereInput[]
    subscriptionId?: UuidFilter<"BillingPayment"> | string
    method?: EnumPaymentMethodFilter<"BillingPayment"> | $Enums.PaymentMethod
    amountPaisa?: IntFilter<"BillingPayment"> | number
    status?: EnumBillingPaymentStatusFilter<"BillingPayment"> | $Enums.BillingPaymentStatus
    challanProofUrl?: StringNullableFilter<"BillingPayment"> | string | null
    challanRefNo?: StringNullableFilter<"BillingPayment"> | string | null
    verifiedAt?: DateTimeNullableFilter<"BillingPayment"> | Date | string | null
    createdAt?: DateTimeFilter<"BillingPayment"> | Date | string
    subscription?: XOR<SubscriptionScalarRelationFilter, SubscriptionWhereInput>
  }, "id" | "referenceNo" | "gatewayTxnId">

  export type BillingPaymentOrderByWithAggregationInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    referenceNo?: SortOrder
    method?: SortOrder
    amountPaisa?: SortOrder
    status?: SortOrder
    gatewayTxnId?: SortOrderInput | SortOrder
    challanProofUrl?: SortOrderInput | SortOrder
    challanRefNo?: SortOrderInput | SortOrder
    verifiedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: BillingPaymentCountOrderByAggregateInput
    _avg?: BillingPaymentAvgOrderByAggregateInput
    _max?: BillingPaymentMaxOrderByAggregateInput
    _min?: BillingPaymentMinOrderByAggregateInput
    _sum?: BillingPaymentSumOrderByAggregateInput
  }

  export type BillingPaymentScalarWhereWithAggregatesInput = {
    AND?: BillingPaymentScalarWhereWithAggregatesInput | BillingPaymentScalarWhereWithAggregatesInput[]
    OR?: BillingPaymentScalarWhereWithAggregatesInput[]
    NOT?: BillingPaymentScalarWhereWithAggregatesInput | BillingPaymentScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"BillingPayment"> | string
    subscriptionId?: UuidWithAggregatesFilter<"BillingPayment"> | string
    referenceNo?: StringWithAggregatesFilter<"BillingPayment"> | string
    method?: EnumPaymentMethodWithAggregatesFilter<"BillingPayment"> | $Enums.PaymentMethod
    amountPaisa?: IntWithAggregatesFilter<"BillingPayment"> | number
    status?: EnumBillingPaymentStatusWithAggregatesFilter<"BillingPayment"> | $Enums.BillingPaymentStatus
    gatewayTxnId?: StringNullableWithAggregatesFilter<"BillingPayment"> | string | null
    challanProofUrl?: StringNullableWithAggregatesFilter<"BillingPayment"> | string | null
    challanRefNo?: StringNullableWithAggregatesFilter<"BillingPayment"> | string | null
    verifiedAt?: DateTimeNullableWithAggregatesFilter<"BillingPayment"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"BillingPayment"> | Date | string
  }

  export type ProvisioningJobWhereInput = {
    AND?: ProvisioningJobWhereInput | ProvisioningJobWhereInput[]
    OR?: ProvisioningJobWhereInput[]
    NOT?: ProvisioningJobWhereInput | ProvisioningJobWhereInput[]
    id?: UuidFilter<"ProvisioningJob"> | string
    subscriptionId?: UuidFilter<"ProvisioningJob"> | string
    idempotencyKey?: StringFilter<"ProvisioningJob"> | string
    status?: EnumProvisioningStatusFilter<"ProvisioningJob"> | $Enums.ProvisioningStatus
    attempts?: IntFilter<"ProvisioningJob"> | number
    lastError?: StringNullableFilter<"ProvisioningJob"> | string | null
    nextRetryAt?: DateTimeNullableFilter<"ProvisioningJob"> | Date | string | null
    tenantId?: UuidNullableFilter<"ProvisioningJob"> | string | null
    portalUrl?: StringNullableFilter<"ProvisioningJob"> | string | null
    completedAt?: DateTimeNullableFilter<"ProvisioningJob"> | Date | string | null
    createdAt?: DateTimeFilter<"ProvisioningJob"> | Date | string
    subscription?: XOR<SubscriptionScalarRelationFilter, SubscriptionWhereInput>
  }

  export type ProvisioningJobOrderByWithRelationInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrderInput | SortOrder
    nextRetryAt?: SortOrderInput | SortOrder
    tenantId?: SortOrderInput | SortOrder
    portalUrl?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    subscription?: SubscriptionOrderByWithRelationInput
  }

  export type ProvisioningJobWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    subscriptionId?: string
    idempotencyKey?: string
    AND?: ProvisioningJobWhereInput | ProvisioningJobWhereInput[]
    OR?: ProvisioningJobWhereInput[]
    NOT?: ProvisioningJobWhereInput | ProvisioningJobWhereInput[]
    status?: EnumProvisioningStatusFilter<"ProvisioningJob"> | $Enums.ProvisioningStatus
    attempts?: IntFilter<"ProvisioningJob"> | number
    lastError?: StringNullableFilter<"ProvisioningJob"> | string | null
    nextRetryAt?: DateTimeNullableFilter<"ProvisioningJob"> | Date | string | null
    tenantId?: UuidNullableFilter<"ProvisioningJob"> | string | null
    portalUrl?: StringNullableFilter<"ProvisioningJob"> | string | null
    completedAt?: DateTimeNullableFilter<"ProvisioningJob"> | Date | string | null
    createdAt?: DateTimeFilter<"ProvisioningJob"> | Date | string
    subscription?: XOR<SubscriptionScalarRelationFilter, SubscriptionWhereInput>
  }, "id" | "subscriptionId" | "idempotencyKey">

  export type ProvisioningJobOrderByWithAggregationInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrderInput | SortOrder
    nextRetryAt?: SortOrderInput | SortOrder
    tenantId?: SortOrderInput | SortOrder
    portalUrl?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ProvisioningJobCountOrderByAggregateInput
    _avg?: ProvisioningJobAvgOrderByAggregateInput
    _max?: ProvisioningJobMaxOrderByAggregateInput
    _min?: ProvisioningJobMinOrderByAggregateInput
    _sum?: ProvisioningJobSumOrderByAggregateInput
  }

  export type ProvisioningJobScalarWhereWithAggregatesInput = {
    AND?: ProvisioningJobScalarWhereWithAggregatesInput | ProvisioningJobScalarWhereWithAggregatesInput[]
    OR?: ProvisioningJobScalarWhereWithAggregatesInput[]
    NOT?: ProvisioningJobScalarWhereWithAggregatesInput | ProvisioningJobScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ProvisioningJob"> | string
    subscriptionId?: UuidWithAggregatesFilter<"ProvisioningJob"> | string
    idempotencyKey?: StringWithAggregatesFilter<"ProvisioningJob"> | string
    status?: EnumProvisioningStatusWithAggregatesFilter<"ProvisioningJob"> | $Enums.ProvisioningStatus
    attempts?: IntWithAggregatesFilter<"ProvisioningJob"> | number
    lastError?: StringNullableWithAggregatesFilter<"ProvisioningJob"> | string | null
    nextRetryAt?: DateTimeNullableWithAggregatesFilter<"ProvisioningJob"> | Date | string | null
    tenantId?: UuidNullableWithAggregatesFilter<"ProvisioningJob"> | string | null
    portalUrl?: StringNullableWithAggregatesFilter<"ProvisioningJob"> | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"ProvisioningJob"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ProvisioningJob"> | Date | string
  }

  export type DemoLeadWhereInput = {
    AND?: DemoLeadWhereInput | DemoLeadWhereInput[]
    OR?: DemoLeadWhereInput[]
    NOT?: DemoLeadWhereInput | DemoLeadWhereInput[]
    id?: UuidFilter<"DemoLead"> | string
    schoolName?: StringFilter<"DemoLead"> | string
    contactName?: StringFilter<"DemoLead"> | string
    phone?: StringFilter<"DemoLead"> | string
    email?: StringFilter<"DemoLead"> | string
    message?: StringFilter<"DemoLead"> | string
    createdAt?: DateTimeFilter<"DemoLead"> | Date | string
  }

  export type DemoLeadOrderByWithRelationInput = {
    id?: SortOrder
    schoolName?: SortOrder
    contactName?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }

  export type DemoLeadWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DemoLeadWhereInput | DemoLeadWhereInput[]
    OR?: DemoLeadWhereInput[]
    NOT?: DemoLeadWhereInput | DemoLeadWhereInput[]
    schoolName?: StringFilter<"DemoLead"> | string
    contactName?: StringFilter<"DemoLead"> | string
    phone?: StringFilter<"DemoLead"> | string
    email?: StringFilter<"DemoLead"> | string
    message?: StringFilter<"DemoLead"> | string
    createdAt?: DateTimeFilter<"DemoLead"> | Date | string
  }, "id">

  export type DemoLeadOrderByWithAggregationInput = {
    id?: SortOrder
    schoolName?: SortOrder
    contactName?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
    _count?: DemoLeadCountOrderByAggregateInput
    _max?: DemoLeadMaxOrderByAggregateInput
    _min?: DemoLeadMinOrderByAggregateInput
  }

  export type DemoLeadScalarWhereWithAggregatesInput = {
    AND?: DemoLeadScalarWhereWithAggregatesInput | DemoLeadScalarWhereWithAggregatesInput[]
    OR?: DemoLeadScalarWhereWithAggregatesInput[]
    NOT?: DemoLeadScalarWhereWithAggregatesInput | DemoLeadScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"DemoLead"> | string
    schoolName?: StringWithAggregatesFilter<"DemoLead"> | string
    contactName?: StringWithAggregatesFilter<"DemoLead"> | string
    phone?: StringWithAggregatesFilter<"DemoLead"> | string
    email?: StringWithAggregatesFilter<"DemoLead"> | string
    message?: StringWithAggregatesFilter<"DemoLead"> | string
    createdAt?: DateTimeWithAggregatesFilter<"DemoLead"> | Date | string
  }

  export type BillingAuditLogWhereInput = {
    AND?: BillingAuditLogWhereInput | BillingAuditLogWhereInput[]
    OR?: BillingAuditLogWhereInput[]
    NOT?: BillingAuditLogWhereInput | BillingAuditLogWhereInput[]
    id?: UuidFilter<"BillingAuditLog"> | string
    actorType?: StringFilter<"BillingAuditLog"> | string
    actorId?: StringNullableFilter<"BillingAuditLog"> | string | null
    action?: StringFilter<"BillingAuditLog"> | string
    entityType?: StringFilter<"BillingAuditLog"> | string
    entityId?: StringNullableFilter<"BillingAuditLog"> | string | null
    payloadJson?: JsonFilter<"BillingAuditLog">
    createdAt?: DateTimeFilter<"BillingAuditLog"> | Date | string
  }

  export type BillingAuditLogOrderByWithRelationInput = {
    id?: SortOrder
    actorType?: SortOrder
    actorId?: SortOrderInput | SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrderInput | SortOrder
    payloadJson?: SortOrder
    createdAt?: SortOrder
  }

  export type BillingAuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BillingAuditLogWhereInput | BillingAuditLogWhereInput[]
    OR?: BillingAuditLogWhereInput[]
    NOT?: BillingAuditLogWhereInput | BillingAuditLogWhereInput[]
    actorType?: StringFilter<"BillingAuditLog"> | string
    actorId?: StringNullableFilter<"BillingAuditLog"> | string | null
    action?: StringFilter<"BillingAuditLog"> | string
    entityType?: StringFilter<"BillingAuditLog"> | string
    entityId?: StringNullableFilter<"BillingAuditLog"> | string | null
    payloadJson?: JsonFilter<"BillingAuditLog">
    createdAt?: DateTimeFilter<"BillingAuditLog"> | Date | string
  }, "id">

  export type BillingAuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    actorType?: SortOrder
    actorId?: SortOrderInput | SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrderInput | SortOrder
    payloadJson?: SortOrder
    createdAt?: SortOrder
    _count?: BillingAuditLogCountOrderByAggregateInput
    _max?: BillingAuditLogMaxOrderByAggregateInput
    _min?: BillingAuditLogMinOrderByAggregateInput
  }

  export type BillingAuditLogScalarWhereWithAggregatesInput = {
    AND?: BillingAuditLogScalarWhereWithAggregatesInput | BillingAuditLogScalarWhereWithAggregatesInput[]
    OR?: BillingAuditLogScalarWhereWithAggregatesInput[]
    NOT?: BillingAuditLogScalarWhereWithAggregatesInput | BillingAuditLogScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"BillingAuditLog"> | string
    actorType?: StringWithAggregatesFilter<"BillingAuditLog"> | string
    actorId?: StringNullableWithAggregatesFilter<"BillingAuditLog"> | string | null
    action?: StringWithAggregatesFilter<"BillingAuditLog"> | string
    entityType?: StringWithAggregatesFilter<"BillingAuditLog"> | string
    entityId?: StringNullableWithAggregatesFilter<"BillingAuditLog"> | string | null
    payloadJson?: JsonWithAggregatesFilter<"BillingAuditLog">
    createdAt?: DateTimeWithAggregatesFilter<"BillingAuditLog"> | Date | string
  }

  export type PlanCreateInput = {
    id?: string
    code: string
    name: string
    nameUr: string
    description: string
    descriptionUr: string
    monthlyPricePaisa: number
    annualPricePaisa: number
    maxStudents: number
    maxTeachers: number
    maxStorageBytes: bigint | number
    trialDays?: number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: number
    subscriptions?: SubscriptionCreateNestedManyWithoutPlanInput
  }

  export type PlanUncheckedCreateInput = {
    id?: string
    code: string
    name: string
    nameUr: string
    description: string
    descriptionUr: string
    monthlyPricePaisa: number
    annualPricePaisa: number
    maxStudents: number
    maxTeachers: number
    maxStorageBytes: bigint | number
    trialDays?: number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: number
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutPlanInput
  }

  export type PlanUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameUr?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    descriptionUr?: StringFieldUpdateOperationsInput | string
    monthlyPricePaisa?: IntFieldUpdateOperationsInput | number
    annualPricePaisa?: IntFieldUpdateOperationsInput | number
    maxStudents?: IntFieldUpdateOperationsInput | number
    maxTeachers?: IntFieldUpdateOperationsInput | number
    maxStorageBytes?: BigIntFieldUpdateOperationsInput | bigint | number
    trialDays?: IntFieldUpdateOperationsInput | number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: BoolFieldUpdateOperationsInput | boolean
    isCustomPricing?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    subscriptions?: SubscriptionUpdateManyWithoutPlanNestedInput
  }

  export type PlanUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameUr?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    descriptionUr?: StringFieldUpdateOperationsInput | string
    monthlyPricePaisa?: IntFieldUpdateOperationsInput | number
    annualPricePaisa?: IntFieldUpdateOperationsInput | number
    maxStudents?: IntFieldUpdateOperationsInput | number
    maxTeachers?: IntFieldUpdateOperationsInput | number
    maxStorageBytes?: BigIntFieldUpdateOperationsInput | bigint | number
    trialDays?: IntFieldUpdateOperationsInput | number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: BoolFieldUpdateOperationsInput | boolean
    isCustomPricing?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutPlanNestedInput
  }

  export type PlanCreateManyInput = {
    id?: string
    code: string
    name: string
    nameUr: string
    description: string
    descriptionUr: string
    monthlyPricePaisa: number
    annualPricePaisa: number
    maxStudents: number
    maxTeachers: number
    maxStorageBytes: bigint | number
    trialDays?: number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: number
  }

  export type PlanUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameUr?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    descriptionUr?: StringFieldUpdateOperationsInput | string
    monthlyPricePaisa?: IntFieldUpdateOperationsInput | number
    annualPricePaisa?: IntFieldUpdateOperationsInput | number
    maxStudents?: IntFieldUpdateOperationsInput | number
    maxTeachers?: IntFieldUpdateOperationsInput | number
    maxStorageBytes?: BigIntFieldUpdateOperationsInput | bigint | number
    trialDays?: IntFieldUpdateOperationsInput | number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: BoolFieldUpdateOperationsInput | boolean
    isCustomPricing?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type PlanUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameUr?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    descriptionUr?: StringFieldUpdateOperationsInput | string
    monthlyPricePaisa?: IntFieldUpdateOperationsInput | number
    annualPricePaisa?: IntFieldUpdateOperationsInput | number
    maxStudents?: IntFieldUpdateOperationsInput | number
    maxTeachers?: IntFieldUpdateOperationsInput | number
    maxStorageBytes?: BigIntFieldUpdateOperationsInput | bigint | number
    trialDays?: IntFieldUpdateOperationsInput | number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: BoolFieldUpdateOperationsInput | boolean
    isCustomPricing?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type PlatformSettingCreateInput = {
    key: string
    valueJson: JsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type PlatformSettingUncheckedCreateInput = {
    key: string
    valueJson: JsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type PlatformSettingUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    valueJson?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlatformSettingUncheckedUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    valueJson?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlatformSettingCreateManyInput = {
    key: string
    valueJson: JsonNullValueInput | InputJsonValue
    updatedAt?: Date | string
  }

  export type PlatformSettingUpdateManyMutationInput = {
    key?: StringFieldUpdateOperationsInput | string
    valueJson?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlatformSettingUncheckedUpdateManyInput = {
    key?: StringFieldUpdateOperationsInput | string
    valueJson?: JsonNullValueInput | InputJsonValue
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CustomerAccountCreateInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    institutionName: string
    slug: string
    academicMode?: string
    defaultLocale?: string
    createdAt?: Date | string
    subscriptions?: SubscriptionCreateNestedManyWithoutCustomerInput
  }

  export type CustomerAccountUncheckedCreateInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    institutionName: string
    slug: string
    academicMode?: string
    defaultLocale?: string
    createdAt?: Date | string
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type CustomerAccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    institutionName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    academicMode?: StringFieldUpdateOperationsInput | string
    defaultLocale?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: SubscriptionUpdateManyWithoutCustomerNestedInput
  }

  export type CustomerAccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    institutionName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    academicMode?: StringFieldUpdateOperationsInput | string
    defaultLocale?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type CustomerAccountCreateManyInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    institutionName: string
    slug: string
    academicMode?: string
    defaultLocale?: string
    createdAt?: Date | string
  }

  export type CustomerAccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    institutionName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    academicMode?: StringFieldUpdateOperationsInput | string
    defaultLocale?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CustomerAccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    institutionName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    academicMode?: StringFieldUpdateOperationsInput | string
    defaultLocale?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionCreateInput = {
    id?: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    customer: CustomerAccountCreateNestedOneWithoutSubscriptionsInput
    plan: PlanCreateNestedOneWithoutSubscriptionsInput
    payments?: BillingPaymentCreateNestedManyWithoutSubscriptionInput
    provisioningJob?: ProvisioningJobCreateNestedOneWithoutSubscriptionInput
  }

  export type SubscriptionUncheckedCreateInput = {
    id?: string
    customerId: string
    planId: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: BillingPaymentUncheckedCreateNestedManyWithoutSubscriptionInput
    provisioningJob?: ProvisioningJobUncheckedCreateNestedOneWithoutSubscriptionInput
  }

  export type SubscriptionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    customer?: CustomerAccountUpdateOneRequiredWithoutSubscriptionsNestedInput
    plan?: PlanUpdateOneRequiredWithoutSubscriptionsNestedInput
    payments?: BillingPaymentUpdateManyWithoutSubscriptionNestedInput
    provisioningJob?: ProvisioningJobUpdateOneWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    planId?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: BillingPaymentUncheckedUpdateManyWithoutSubscriptionNestedInput
    provisioningJob?: ProvisioningJobUncheckedUpdateOneWithoutSubscriptionNestedInput
  }

  export type SubscriptionCreateManyInput = {
    id?: string
    customerId: string
    planId: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    planId?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingPaymentCreateInput = {
    id?: string
    referenceNo: string
    method: $Enums.PaymentMethod
    amountPaisa: number
    status?: $Enums.BillingPaymentStatus
    gatewayTxnId?: string | null
    challanProofUrl?: string | null
    challanRefNo?: string | null
    verifiedAt?: Date | string | null
    createdAt?: Date | string
    subscription: SubscriptionCreateNestedOneWithoutPaymentsInput
  }

  export type BillingPaymentUncheckedCreateInput = {
    id?: string
    subscriptionId: string
    referenceNo: string
    method: $Enums.PaymentMethod
    amountPaisa: number
    status?: $Enums.BillingPaymentStatus
    gatewayTxnId?: string | null
    challanProofUrl?: string | null
    challanRefNo?: string | null
    verifiedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BillingPaymentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceNo?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountPaisa?: IntFieldUpdateOperationsInput | number
    status?: EnumBillingPaymentStatusFieldUpdateOperationsInput | $Enums.BillingPaymentStatus
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    challanProofUrl?: NullableStringFieldUpdateOperationsInput | string | null
    challanRefNo?: NullableStringFieldUpdateOperationsInput | string | null
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscription?: SubscriptionUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type BillingPaymentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionId?: StringFieldUpdateOperationsInput | string
    referenceNo?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountPaisa?: IntFieldUpdateOperationsInput | number
    status?: EnumBillingPaymentStatusFieldUpdateOperationsInput | $Enums.BillingPaymentStatus
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    challanProofUrl?: NullableStringFieldUpdateOperationsInput | string | null
    challanRefNo?: NullableStringFieldUpdateOperationsInput | string | null
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingPaymentCreateManyInput = {
    id?: string
    subscriptionId: string
    referenceNo: string
    method: $Enums.PaymentMethod
    amountPaisa: number
    status?: $Enums.BillingPaymentStatus
    gatewayTxnId?: string | null
    challanProofUrl?: string | null
    challanRefNo?: string | null
    verifiedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BillingPaymentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceNo?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountPaisa?: IntFieldUpdateOperationsInput | number
    status?: EnumBillingPaymentStatusFieldUpdateOperationsInput | $Enums.BillingPaymentStatus
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    challanProofUrl?: NullableStringFieldUpdateOperationsInput | string | null
    challanRefNo?: NullableStringFieldUpdateOperationsInput | string | null
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingPaymentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionId?: StringFieldUpdateOperationsInput | string
    referenceNo?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountPaisa?: IntFieldUpdateOperationsInput | number
    status?: EnumBillingPaymentStatusFieldUpdateOperationsInput | $Enums.BillingPaymentStatus
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    challanProofUrl?: NullableStringFieldUpdateOperationsInput | string | null
    challanRefNo?: NullableStringFieldUpdateOperationsInput | string | null
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProvisioningJobCreateInput = {
    id?: string
    idempotencyKey: string
    status?: $Enums.ProvisioningStatus
    attempts?: number
    lastError?: string | null
    nextRetryAt?: Date | string | null
    tenantId?: string | null
    portalUrl?: string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
    subscription: SubscriptionCreateNestedOneWithoutProvisioningJobInput
  }

  export type ProvisioningJobUncheckedCreateInput = {
    id?: string
    subscriptionId: string
    idempotencyKey: string
    status?: $Enums.ProvisioningStatus
    attempts?: number
    lastError?: string | null
    nextRetryAt?: Date | string | null
    tenantId?: string | null
    portalUrl?: string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ProvisioningJobUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumProvisioningStatusFieldUpdateOperationsInput | $Enums.ProvisioningStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscription?: SubscriptionUpdateOneRequiredWithoutProvisioningJobNestedInput
  }

  export type ProvisioningJobUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionId?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumProvisioningStatusFieldUpdateOperationsInput | $Enums.ProvisioningStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProvisioningJobCreateManyInput = {
    id?: string
    subscriptionId: string
    idempotencyKey: string
    status?: $Enums.ProvisioningStatus
    attempts?: number
    lastError?: string | null
    nextRetryAt?: Date | string | null
    tenantId?: string | null
    portalUrl?: string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ProvisioningJobUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumProvisioningStatusFieldUpdateOperationsInput | $Enums.ProvisioningStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProvisioningJobUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionId?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumProvisioningStatusFieldUpdateOperationsInput | $Enums.ProvisioningStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemoLeadCreateInput = {
    id?: string
    schoolName: string
    contactName: string
    phone: string
    email: string
    message: string
    createdAt?: Date | string
  }

  export type DemoLeadUncheckedCreateInput = {
    id?: string
    schoolName: string
    contactName: string
    phone: string
    email: string
    message: string
    createdAt?: Date | string
  }

  export type DemoLeadUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    schoolName?: StringFieldUpdateOperationsInput | string
    contactName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemoLeadUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    schoolName?: StringFieldUpdateOperationsInput | string
    contactName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemoLeadCreateManyInput = {
    id?: string
    schoolName: string
    contactName: string
    phone: string
    email: string
    message: string
    createdAt?: Date | string
  }

  export type DemoLeadUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    schoolName?: StringFieldUpdateOperationsInput | string
    contactName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemoLeadUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    schoolName?: StringFieldUpdateOperationsInput | string
    contactName?: StringFieldUpdateOperationsInput | string
    phone?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingAuditLogCreateInput = {
    id?: string
    actorType: string
    actorId?: string | null
    action: string
    entityType: string
    entityId?: string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type BillingAuditLogUncheckedCreateInput = {
    id?: string
    actorType: string
    actorId?: string | null
    action: string
    entityType: string
    entityId?: string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type BillingAuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    actorType?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingAuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    actorType?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingAuditLogCreateManyInput = {
    id?: string
    actorType: string
    actorId?: string | null
    action: string
    entityType: string
    entityId?: string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type BillingAuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    actorType?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingAuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    actorType?: StringFieldUpdateOperationsInput | string
    actorId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: NullableStringFieldUpdateOperationsInput | string | null
    payloadJson?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type SubscriptionListRelationFilter = {
    every?: SubscriptionWhereInput
    some?: SubscriptionWhereInput
    none?: SubscriptionWhereInput
  }

  export type SubscriptionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PlanCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameUr?: SortOrder
    description?: SortOrder
    descriptionUr?: SortOrder
    monthlyPricePaisa?: SortOrder
    annualPricePaisa?: SortOrder
    maxStudents?: SortOrder
    maxTeachers?: SortOrder
    maxStorageBytes?: SortOrder
    trialDays?: SortOrder
    enabledModules?: SortOrder
    isRecommended?: SortOrder
    isCustomPricing?: SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
  }

  export type PlanAvgOrderByAggregateInput = {
    monthlyPricePaisa?: SortOrder
    annualPricePaisa?: SortOrder
    maxStudents?: SortOrder
    maxTeachers?: SortOrder
    maxStorageBytes?: SortOrder
    trialDays?: SortOrder
    sortOrder?: SortOrder
  }

  export type PlanMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameUr?: SortOrder
    description?: SortOrder
    descriptionUr?: SortOrder
    monthlyPricePaisa?: SortOrder
    annualPricePaisa?: SortOrder
    maxStudents?: SortOrder
    maxTeachers?: SortOrder
    maxStorageBytes?: SortOrder
    trialDays?: SortOrder
    isRecommended?: SortOrder
    isCustomPricing?: SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
  }

  export type PlanMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameUr?: SortOrder
    description?: SortOrder
    descriptionUr?: SortOrder
    monthlyPricePaisa?: SortOrder
    annualPricePaisa?: SortOrder
    maxStudents?: SortOrder
    maxTeachers?: SortOrder
    maxStorageBytes?: SortOrder
    trialDays?: SortOrder
    isRecommended?: SortOrder
    isCustomPricing?: SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
  }

  export type PlanSumOrderByAggregateInput = {
    monthlyPricePaisa?: SortOrder
    annualPricePaisa?: SortOrder
    maxStudents?: SortOrder
    maxTeachers?: SortOrder
    maxStorageBytes?: SortOrder
    trialDays?: SortOrder
    sortOrder?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type PlatformSettingCountOrderByAggregateInput = {
    key?: SortOrder
    valueJson?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlatformSettingMaxOrderByAggregateInput = {
    key?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlatformSettingMinOrderByAggregateInput = {
    key?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CustomerAccountCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    institutionName?: SortOrder
    slug?: SortOrder
    academicMode?: SortOrder
    defaultLocale?: SortOrder
    createdAt?: SortOrder
  }

  export type CustomerAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    institutionName?: SortOrder
    slug?: SortOrder
    academicMode?: SortOrder
    defaultLocale?: SortOrder
    createdAt?: SortOrder
  }

  export type CustomerAccountMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    phone?: SortOrder
    institutionName?: SortOrder
    slug?: SortOrder
    academicMode?: SortOrder
    defaultLocale?: SortOrder
    createdAt?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type EnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus
  }

  export type EnumBillingCycleFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingCycle | EnumBillingCycleFieldRefInput<$PrismaModel>
    in?: $Enums.BillingCycle[] | ListEnumBillingCycleFieldRefInput<$PrismaModel>
    notIn?: $Enums.BillingCycle[] | ListEnumBillingCycleFieldRefInput<$PrismaModel>
    not?: NestedEnumBillingCycleFilter<$PrismaModel> | $Enums.BillingCycle
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type CustomerAccountScalarRelationFilter = {
    is?: CustomerAccountWhereInput
    isNot?: CustomerAccountWhereInput
  }

  export type PlanScalarRelationFilter = {
    is?: PlanWhereInput
    isNot?: PlanWhereInput
  }

  export type BillingPaymentListRelationFilter = {
    every?: BillingPaymentWhereInput
    some?: BillingPaymentWhereInput
    none?: BillingPaymentWhereInput
  }

  export type ProvisioningJobNullableScalarRelationFilter = {
    is?: ProvisioningJobWhereInput | null
    isNot?: ProvisioningJobWhereInput | null
  }

  export type BillingPaymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SubscriptionCountOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    planId?: SortOrder
    tenantId?: SortOrder
    status?: SortOrder
    billingCycle?: SortOrder
    trialEndsAt?: SortOrder
    currentPeriodEnd?: SortOrder
    acceptedTermsAt?: SortOrder
    portalUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubscriptionMaxOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    planId?: SortOrder
    tenantId?: SortOrder
    status?: SortOrder
    billingCycle?: SortOrder
    trialEndsAt?: SortOrder
    currentPeriodEnd?: SortOrder
    acceptedTermsAt?: SortOrder
    portalUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubscriptionMinOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    planId?: SortOrder
    tenantId?: SortOrder
    status?: SortOrder
    billingCycle?: SortOrder
    trialEndsAt?: SortOrder
    currentPeriodEnd?: SortOrder
    acceptedTermsAt?: SortOrder
    portalUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
    _max?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
  }

  export type EnumBillingCycleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingCycle | EnumBillingCycleFieldRefInput<$PrismaModel>
    in?: $Enums.BillingCycle[] | ListEnumBillingCycleFieldRefInput<$PrismaModel>
    notIn?: $Enums.BillingCycle[] | ListEnumBillingCycleFieldRefInput<$PrismaModel>
    not?: NestedEnumBillingCycleWithAggregatesFilter<$PrismaModel> | $Enums.BillingCycle
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBillingCycleFilter<$PrismaModel>
    _max?: NestedEnumBillingCycleFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumPaymentMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentMethodFilter<$PrismaModel> | $Enums.PaymentMethod
  }

  export type EnumBillingPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingPaymentStatus | EnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BillingPaymentStatus[] | ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BillingPaymentStatus[] | ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBillingPaymentStatusFilter<$PrismaModel> | $Enums.BillingPaymentStatus
  }

  export type SubscriptionScalarRelationFilter = {
    is?: SubscriptionWhereInput
    isNot?: SubscriptionWhereInput
  }

  export type BillingPaymentCountOrderByAggregateInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    referenceNo?: SortOrder
    method?: SortOrder
    amountPaisa?: SortOrder
    status?: SortOrder
    gatewayTxnId?: SortOrder
    challanProofUrl?: SortOrder
    challanRefNo?: SortOrder
    verifiedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type BillingPaymentAvgOrderByAggregateInput = {
    amountPaisa?: SortOrder
  }

  export type BillingPaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    referenceNo?: SortOrder
    method?: SortOrder
    amountPaisa?: SortOrder
    status?: SortOrder
    gatewayTxnId?: SortOrder
    challanProofUrl?: SortOrder
    challanRefNo?: SortOrder
    verifiedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type BillingPaymentMinOrderByAggregateInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    referenceNo?: SortOrder
    method?: SortOrder
    amountPaisa?: SortOrder
    status?: SortOrder
    gatewayTxnId?: SortOrder
    challanProofUrl?: SortOrder
    challanRefNo?: SortOrder
    verifiedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type BillingPaymentSumOrderByAggregateInput = {
    amountPaisa?: SortOrder
  }

  export type EnumPaymentMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentMethodWithAggregatesFilter<$PrismaModel> | $Enums.PaymentMethod
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentMethodFilter<$PrismaModel>
    _max?: NestedEnumPaymentMethodFilter<$PrismaModel>
  }

  export type EnumBillingPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingPaymentStatus | EnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BillingPaymentStatus[] | ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BillingPaymentStatus[] | ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBillingPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.BillingPaymentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBillingPaymentStatusFilter<$PrismaModel>
    _max?: NestedEnumBillingPaymentStatusFilter<$PrismaModel>
  }

  export type EnumProvisioningStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProvisioningStatus | EnumProvisioningStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProvisioningStatus[] | ListEnumProvisioningStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProvisioningStatus[] | ListEnumProvisioningStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProvisioningStatusFilter<$PrismaModel> | $Enums.ProvisioningStatus
  }

  export type ProvisioningJobCountOrderByAggregateInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrder
    nextRetryAt?: SortOrder
    tenantId?: SortOrder
    portalUrl?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ProvisioningJobAvgOrderByAggregateInput = {
    attempts?: SortOrder
  }

  export type ProvisioningJobMaxOrderByAggregateInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrder
    nextRetryAt?: SortOrder
    tenantId?: SortOrder
    portalUrl?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ProvisioningJobMinOrderByAggregateInput = {
    id?: SortOrder
    subscriptionId?: SortOrder
    idempotencyKey?: SortOrder
    status?: SortOrder
    attempts?: SortOrder
    lastError?: SortOrder
    nextRetryAt?: SortOrder
    tenantId?: SortOrder
    portalUrl?: SortOrder
    completedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ProvisioningJobSumOrderByAggregateInput = {
    attempts?: SortOrder
  }

  export type EnumProvisioningStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProvisioningStatus | EnumProvisioningStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProvisioningStatus[] | ListEnumProvisioningStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProvisioningStatus[] | ListEnumProvisioningStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProvisioningStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProvisioningStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProvisioningStatusFilter<$PrismaModel>
    _max?: NestedEnumProvisioningStatusFilter<$PrismaModel>
  }

  export type DemoLeadCountOrderByAggregateInput = {
    id?: SortOrder
    schoolName?: SortOrder
    contactName?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }

  export type DemoLeadMaxOrderByAggregateInput = {
    id?: SortOrder
    schoolName?: SortOrder
    contactName?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }

  export type DemoLeadMinOrderByAggregateInput = {
    id?: SortOrder
    schoolName?: SortOrder
    contactName?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }

  export type BillingAuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    actorType?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    payloadJson?: SortOrder
    createdAt?: SortOrder
  }

  export type BillingAuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    actorType?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    createdAt?: SortOrder
  }

  export type BillingAuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    actorType?: SortOrder
    actorId?: SortOrder
    action?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    createdAt?: SortOrder
  }

  export type SubscriptionCreateNestedManyWithoutPlanInput = {
    create?: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput> | SubscriptionCreateWithoutPlanInput[] | SubscriptionUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPlanInput | SubscriptionCreateOrConnectWithoutPlanInput[]
    createMany?: SubscriptionCreateManyPlanInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type SubscriptionUncheckedCreateNestedManyWithoutPlanInput = {
    create?: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput> | SubscriptionCreateWithoutPlanInput[] | SubscriptionUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPlanInput | SubscriptionCreateOrConnectWithoutPlanInput[]
    createMany?: SubscriptionCreateManyPlanInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type SubscriptionUpdateManyWithoutPlanNestedInput = {
    create?: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput> | SubscriptionCreateWithoutPlanInput[] | SubscriptionUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPlanInput | SubscriptionCreateOrConnectWithoutPlanInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutPlanInput | SubscriptionUpsertWithWhereUniqueWithoutPlanInput[]
    createMany?: SubscriptionCreateManyPlanInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutPlanInput | SubscriptionUpdateWithWhereUniqueWithoutPlanInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutPlanInput | SubscriptionUpdateManyWithWhereWithoutPlanInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type SubscriptionUncheckedUpdateManyWithoutPlanNestedInput = {
    create?: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput> | SubscriptionCreateWithoutPlanInput[] | SubscriptionUncheckedCreateWithoutPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPlanInput | SubscriptionCreateOrConnectWithoutPlanInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutPlanInput | SubscriptionUpsertWithWhereUniqueWithoutPlanInput[]
    createMany?: SubscriptionCreateManyPlanInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutPlanInput | SubscriptionUpdateWithWhereUniqueWithoutPlanInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutPlanInput | SubscriptionUpdateManyWithWhereWithoutPlanInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SubscriptionCreateNestedManyWithoutCustomerInput = {
    create?: XOR<SubscriptionCreateWithoutCustomerInput, SubscriptionUncheckedCreateWithoutCustomerInput> | SubscriptionCreateWithoutCustomerInput[] | SubscriptionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutCustomerInput | SubscriptionCreateOrConnectWithoutCustomerInput[]
    createMany?: SubscriptionCreateManyCustomerInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type SubscriptionUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: XOR<SubscriptionCreateWithoutCustomerInput, SubscriptionUncheckedCreateWithoutCustomerInput> | SubscriptionCreateWithoutCustomerInput[] | SubscriptionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutCustomerInput | SubscriptionCreateOrConnectWithoutCustomerInput[]
    createMany?: SubscriptionCreateManyCustomerInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type SubscriptionUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<SubscriptionCreateWithoutCustomerInput, SubscriptionUncheckedCreateWithoutCustomerInput> | SubscriptionCreateWithoutCustomerInput[] | SubscriptionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutCustomerInput | SubscriptionCreateOrConnectWithoutCustomerInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutCustomerInput | SubscriptionUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: SubscriptionCreateManyCustomerInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutCustomerInput | SubscriptionUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutCustomerInput | SubscriptionUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type SubscriptionUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<SubscriptionCreateWithoutCustomerInput, SubscriptionUncheckedCreateWithoutCustomerInput> | SubscriptionCreateWithoutCustomerInput[] | SubscriptionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutCustomerInput | SubscriptionCreateOrConnectWithoutCustomerInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutCustomerInput | SubscriptionUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: SubscriptionCreateManyCustomerInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutCustomerInput | SubscriptionUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutCustomerInput | SubscriptionUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type CustomerAccountCreateNestedOneWithoutSubscriptionsInput = {
    create?: XOR<CustomerAccountCreateWithoutSubscriptionsInput, CustomerAccountUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: CustomerAccountCreateOrConnectWithoutSubscriptionsInput
    connect?: CustomerAccountWhereUniqueInput
  }

  export type PlanCreateNestedOneWithoutSubscriptionsInput = {
    create?: XOR<PlanCreateWithoutSubscriptionsInput, PlanUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: PlanCreateOrConnectWithoutSubscriptionsInput
    connect?: PlanWhereUniqueInput
  }

  export type BillingPaymentCreateNestedManyWithoutSubscriptionInput = {
    create?: XOR<BillingPaymentCreateWithoutSubscriptionInput, BillingPaymentUncheckedCreateWithoutSubscriptionInput> | BillingPaymentCreateWithoutSubscriptionInput[] | BillingPaymentUncheckedCreateWithoutSubscriptionInput[]
    connectOrCreate?: BillingPaymentCreateOrConnectWithoutSubscriptionInput | BillingPaymentCreateOrConnectWithoutSubscriptionInput[]
    createMany?: BillingPaymentCreateManySubscriptionInputEnvelope
    connect?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
  }

  export type ProvisioningJobCreateNestedOneWithoutSubscriptionInput = {
    create?: XOR<ProvisioningJobCreateWithoutSubscriptionInput, ProvisioningJobUncheckedCreateWithoutSubscriptionInput>
    connectOrCreate?: ProvisioningJobCreateOrConnectWithoutSubscriptionInput
    connect?: ProvisioningJobWhereUniqueInput
  }

  export type BillingPaymentUncheckedCreateNestedManyWithoutSubscriptionInput = {
    create?: XOR<BillingPaymentCreateWithoutSubscriptionInput, BillingPaymentUncheckedCreateWithoutSubscriptionInput> | BillingPaymentCreateWithoutSubscriptionInput[] | BillingPaymentUncheckedCreateWithoutSubscriptionInput[]
    connectOrCreate?: BillingPaymentCreateOrConnectWithoutSubscriptionInput | BillingPaymentCreateOrConnectWithoutSubscriptionInput[]
    createMany?: BillingPaymentCreateManySubscriptionInputEnvelope
    connect?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
  }

  export type ProvisioningJobUncheckedCreateNestedOneWithoutSubscriptionInput = {
    create?: XOR<ProvisioningJobCreateWithoutSubscriptionInput, ProvisioningJobUncheckedCreateWithoutSubscriptionInput>
    connectOrCreate?: ProvisioningJobCreateOrConnectWithoutSubscriptionInput
    connect?: ProvisioningJobWhereUniqueInput
  }

  export type EnumSubscriptionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SubscriptionStatus
  }

  export type EnumBillingCycleFieldUpdateOperationsInput = {
    set?: $Enums.BillingCycle
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type CustomerAccountUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: XOR<CustomerAccountCreateWithoutSubscriptionsInput, CustomerAccountUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: CustomerAccountCreateOrConnectWithoutSubscriptionsInput
    upsert?: CustomerAccountUpsertWithoutSubscriptionsInput
    connect?: CustomerAccountWhereUniqueInput
    update?: XOR<XOR<CustomerAccountUpdateToOneWithWhereWithoutSubscriptionsInput, CustomerAccountUpdateWithoutSubscriptionsInput>, CustomerAccountUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type PlanUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: XOR<PlanCreateWithoutSubscriptionsInput, PlanUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: PlanCreateOrConnectWithoutSubscriptionsInput
    upsert?: PlanUpsertWithoutSubscriptionsInput
    connect?: PlanWhereUniqueInput
    update?: XOR<XOR<PlanUpdateToOneWithWhereWithoutSubscriptionsInput, PlanUpdateWithoutSubscriptionsInput>, PlanUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type BillingPaymentUpdateManyWithoutSubscriptionNestedInput = {
    create?: XOR<BillingPaymentCreateWithoutSubscriptionInput, BillingPaymentUncheckedCreateWithoutSubscriptionInput> | BillingPaymentCreateWithoutSubscriptionInput[] | BillingPaymentUncheckedCreateWithoutSubscriptionInput[]
    connectOrCreate?: BillingPaymentCreateOrConnectWithoutSubscriptionInput | BillingPaymentCreateOrConnectWithoutSubscriptionInput[]
    upsert?: BillingPaymentUpsertWithWhereUniqueWithoutSubscriptionInput | BillingPaymentUpsertWithWhereUniqueWithoutSubscriptionInput[]
    createMany?: BillingPaymentCreateManySubscriptionInputEnvelope
    set?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
    disconnect?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
    delete?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
    connect?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
    update?: BillingPaymentUpdateWithWhereUniqueWithoutSubscriptionInput | BillingPaymentUpdateWithWhereUniqueWithoutSubscriptionInput[]
    updateMany?: BillingPaymentUpdateManyWithWhereWithoutSubscriptionInput | BillingPaymentUpdateManyWithWhereWithoutSubscriptionInput[]
    deleteMany?: BillingPaymentScalarWhereInput | BillingPaymentScalarWhereInput[]
  }

  export type ProvisioningJobUpdateOneWithoutSubscriptionNestedInput = {
    create?: XOR<ProvisioningJobCreateWithoutSubscriptionInput, ProvisioningJobUncheckedCreateWithoutSubscriptionInput>
    connectOrCreate?: ProvisioningJobCreateOrConnectWithoutSubscriptionInput
    upsert?: ProvisioningJobUpsertWithoutSubscriptionInput
    disconnect?: ProvisioningJobWhereInput | boolean
    delete?: ProvisioningJobWhereInput | boolean
    connect?: ProvisioningJobWhereUniqueInput
    update?: XOR<XOR<ProvisioningJobUpdateToOneWithWhereWithoutSubscriptionInput, ProvisioningJobUpdateWithoutSubscriptionInput>, ProvisioningJobUncheckedUpdateWithoutSubscriptionInput>
  }

  export type BillingPaymentUncheckedUpdateManyWithoutSubscriptionNestedInput = {
    create?: XOR<BillingPaymentCreateWithoutSubscriptionInput, BillingPaymentUncheckedCreateWithoutSubscriptionInput> | BillingPaymentCreateWithoutSubscriptionInput[] | BillingPaymentUncheckedCreateWithoutSubscriptionInput[]
    connectOrCreate?: BillingPaymentCreateOrConnectWithoutSubscriptionInput | BillingPaymentCreateOrConnectWithoutSubscriptionInput[]
    upsert?: BillingPaymentUpsertWithWhereUniqueWithoutSubscriptionInput | BillingPaymentUpsertWithWhereUniqueWithoutSubscriptionInput[]
    createMany?: BillingPaymentCreateManySubscriptionInputEnvelope
    set?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
    disconnect?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
    delete?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
    connect?: BillingPaymentWhereUniqueInput | BillingPaymentWhereUniqueInput[]
    update?: BillingPaymentUpdateWithWhereUniqueWithoutSubscriptionInput | BillingPaymentUpdateWithWhereUniqueWithoutSubscriptionInput[]
    updateMany?: BillingPaymentUpdateManyWithWhereWithoutSubscriptionInput | BillingPaymentUpdateManyWithWhereWithoutSubscriptionInput[]
    deleteMany?: BillingPaymentScalarWhereInput | BillingPaymentScalarWhereInput[]
  }

  export type ProvisioningJobUncheckedUpdateOneWithoutSubscriptionNestedInput = {
    create?: XOR<ProvisioningJobCreateWithoutSubscriptionInput, ProvisioningJobUncheckedCreateWithoutSubscriptionInput>
    connectOrCreate?: ProvisioningJobCreateOrConnectWithoutSubscriptionInput
    upsert?: ProvisioningJobUpsertWithoutSubscriptionInput
    disconnect?: ProvisioningJobWhereInput | boolean
    delete?: ProvisioningJobWhereInput | boolean
    connect?: ProvisioningJobWhereUniqueInput
    update?: XOR<XOR<ProvisioningJobUpdateToOneWithWhereWithoutSubscriptionInput, ProvisioningJobUpdateWithoutSubscriptionInput>, ProvisioningJobUncheckedUpdateWithoutSubscriptionInput>
  }

  export type SubscriptionCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<SubscriptionCreateWithoutPaymentsInput, SubscriptionUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPaymentsInput
    connect?: SubscriptionWhereUniqueInput
  }

  export type EnumPaymentMethodFieldUpdateOperationsInput = {
    set?: $Enums.PaymentMethod
  }

  export type EnumBillingPaymentStatusFieldUpdateOperationsInput = {
    set?: $Enums.BillingPaymentStatus
  }

  export type SubscriptionUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<SubscriptionCreateWithoutPaymentsInput, SubscriptionUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPaymentsInput
    upsert?: SubscriptionUpsertWithoutPaymentsInput
    connect?: SubscriptionWhereUniqueInput
    update?: XOR<XOR<SubscriptionUpdateToOneWithWhereWithoutPaymentsInput, SubscriptionUpdateWithoutPaymentsInput>, SubscriptionUncheckedUpdateWithoutPaymentsInput>
  }

  export type SubscriptionCreateNestedOneWithoutProvisioningJobInput = {
    create?: XOR<SubscriptionCreateWithoutProvisioningJobInput, SubscriptionUncheckedCreateWithoutProvisioningJobInput>
    connectOrCreate?: SubscriptionCreateOrConnectWithoutProvisioningJobInput
    connect?: SubscriptionWhereUniqueInput
  }

  export type EnumProvisioningStatusFieldUpdateOperationsInput = {
    set?: $Enums.ProvisioningStatus
  }

  export type SubscriptionUpdateOneRequiredWithoutProvisioningJobNestedInput = {
    create?: XOR<SubscriptionCreateWithoutProvisioningJobInput, SubscriptionUncheckedCreateWithoutProvisioningJobInput>
    connectOrCreate?: SubscriptionCreateOrConnectWithoutProvisioningJobInput
    upsert?: SubscriptionUpsertWithoutProvisioningJobInput
    connect?: SubscriptionWhereUniqueInput
    update?: XOR<XOR<SubscriptionUpdateToOneWithWhereWithoutProvisioningJobInput, SubscriptionUpdateWithoutProvisioningJobInput>, SubscriptionUncheckedUpdateWithoutProvisioningJobInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus
  }

  export type NestedEnumBillingCycleFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingCycle | EnumBillingCycleFieldRefInput<$PrismaModel>
    in?: $Enums.BillingCycle[] | ListEnumBillingCycleFieldRefInput<$PrismaModel>
    notIn?: $Enums.BillingCycle[] | ListEnumBillingCycleFieldRefInput<$PrismaModel>
    not?: NestedEnumBillingCycleFilter<$PrismaModel> | $Enums.BillingCycle
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
    _max?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
  }

  export type NestedEnumBillingCycleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingCycle | EnumBillingCycleFieldRefInput<$PrismaModel>
    in?: $Enums.BillingCycle[] | ListEnumBillingCycleFieldRefInput<$PrismaModel>
    notIn?: $Enums.BillingCycle[] | ListEnumBillingCycleFieldRefInput<$PrismaModel>
    not?: NestedEnumBillingCycleWithAggregatesFilter<$PrismaModel> | $Enums.BillingCycle
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBillingCycleFilter<$PrismaModel>
    _max?: NestedEnumBillingCycleFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumPaymentMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentMethodFilter<$PrismaModel> | $Enums.PaymentMethod
  }

  export type NestedEnumBillingPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingPaymentStatus | EnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BillingPaymentStatus[] | ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BillingPaymentStatus[] | ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBillingPaymentStatusFilter<$PrismaModel> | $Enums.BillingPaymentStatus
  }

  export type NestedEnumPaymentMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentMethod | EnumPaymentMethodFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentMethod[] | ListEnumPaymentMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentMethodWithAggregatesFilter<$PrismaModel> | $Enums.PaymentMethod
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentMethodFilter<$PrismaModel>
    _max?: NestedEnumPaymentMethodFilter<$PrismaModel>
  }

  export type NestedEnumBillingPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BillingPaymentStatus | EnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BillingPaymentStatus[] | ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BillingPaymentStatus[] | ListEnumBillingPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBillingPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.BillingPaymentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBillingPaymentStatusFilter<$PrismaModel>
    _max?: NestedEnumBillingPaymentStatusFilter<$PrismaModel>
  }

  export type NestedEnumProvisioningStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProvisioningStatus | EnumProvisioningStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProvisioningStatus[] | ListEnumProvisioningStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProvisioningStatus[] | ListEnumProvisioningStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProvisioningStatusFilter<$PrismaModel> | $Enums.ProvisioningStatus
  }

  export type NestedEnumProvisioningStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProvisioningStatus | EnumProvisioningStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ProvisioningStatus[] | ListEnumProvisioningStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ProvisioningStatus[] | ListEnumProvisioningStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumProvisioningStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProvisioningStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumProvisioningStatusFilter<$PrismaModel>
    _max?: NestedEnumProvisioningStatusFilter<$PrismaModel>
  }

  export type SubscriptionCreateWithoutPlanInput = {
    id?: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    customer: CustomerAccountCreateNestedOneWithoutSubscriptionsInput
    payments?: BillingPaymentCreateNestedManyWithoutSubscriptionInput
    provisioningJob?: ProvisioningJobCreateNestedOneWithoutSubscriptionInput
  }

  export type SubscriptionUncheckedCreateWithoutPlanInput = {
    id?: string
    customerId: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: BillingPaymentUncheckedCreateNestedManyWithoutSubscriptionInput
    provisioningJob?: ProvisioningJobUncheckedCreateNestedOneWithoutSubscriptionInput
  }

  export type SubscriptionCreateOrConnectWithoutPlanInput = {
    where: SubscriptionWhereUniqueInput
    create: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput>
  }

  export type SubscriptionCreateManyPlanInputEnvelope = {
    data: SubscriptionCreateManyPlanInput | SubscriptionCreateManyPlanInput[]
    skipDuplicates?: boolean
  }

  export type SubscriptionUpsertWithWhereUniqueWithoutPlanInput = {
    where: SubscriptionWhereUniqueInput
    update: XOR<SubscriptionUpdateWithoutPlanInput, SubscriptionUncheckedUpdateWithoutPlanInput>
    create: XOR<SubscriptionCreateWithoutPlanInput, SubscriptionUncheckedCreateWithoutPlanInput>
  }

  export type SubscriptionUpdateWithWhereUniqueWithoutPlanInput = {
    where: SubscriptionWhereUniqueInput
    data: XOR<SubscriptionUpdateWithoutPlanInput, SubscriptionUncheckedUpdateWithoutPlanInput>
  }

  export type SubscriptionUpdateManyWithWhereWithoutPlanInput = {
    where: SubscriptionScalarWhereInput
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyWithoutPlanInput>
  }

  export type SubscriptionScalarWhereInput = {
    AND?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
    OR?: SubscriptionScalarWhereInput[]
    NOT?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
    id?: UuidFilter<"Subscription"> | string
    customerId?: UuidFilter<"Subscription"> | string
    planId?: UuidFilter<"Subscription"> | string
    tenantId?: UuidNullableFilter<"Subscription"> | string | null
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFilter<"Subscription"> | $Enums.BillingCycle
    trialEndsAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    currentPeriodEnd?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    acceptedTermsAt?: DateTimeFilter<"Subscription"> | Date | string
    portalUrl?: StringNullableFilter<"Subscription"> | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
  }

  export type SubscriptionCreateWithoutCustomerInput = {
    id?: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    plan: PlanCreateNestedOneWithoutSubscriptionsInput
    payments?: BillingPaymentCreateNestedManyWithoutSubscriptionInput
    provisioningJob?: ProvisioningJobCreateNestedOneWithoutSubscriptionInput
  }

  export type SubscriptionUncheckedCreateWithoutCustomerInput = {
    id?: string
    planId: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: BillingPaymentUncheckedCreateNestedManyWithoutSubscriptionInput
    provisioningJob?: ProvisioningJobUncheckedCreateNestedOneWithoutSubscriptionInput
  }

  export type SubscriptionCreateOrConnectWithoutCustomerInput = {
    where: SubscriptionWhereUniqueInput
    create: XOR<SubscriptionCreateWithoutCustomerInput, SubscriptionUncheckedCreateWithoutCustomerInput>
  }

  export type SubscriptionCreateManyCustomerInputEnvelope = {
    data: SubscriptionCreateManyCustomerInput | SubscriptionCreateManyCustomerInput[]
    skipDuplicates?: boolean
  }

  export type SubscriptionUpsertWithWhereUniqueWithoutCustomerInput = {
    where: SubscriptionWhereUniqueInput
    update: XOR<SubscriptionUpdateWithoutCustomerInput, SubscriptionUncheckedUpdateWithoutCustomerInput>
    create: XOR<SubscriptionCreateWithoutCustomerInput, SubscriptionUncheckedCreateWithoutCustomerInput>
  }

  export type SubscriptionUpdateWithWhereUniqueWithoutCustomerInput = {
    where: SubscriptionWhereUniqueInput
    data: XOR<SubscriptionUpdateWithoutCustomerInput, SubscriptionUncheckedUpdateWithoutCustomerInput>
  }

  export type SubscriptionUpdateManyWithWhereWithoutCustomerInput = {
    where: SubscriptionScalarWhereInput
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyWithoutCustomerInput>
  }

  export type CustomerAccountCreateWithoutSubscriptionsInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    institutionName: string
    slug: string
    academicMode?: string
    defaultLocale?: string
    createdAt?: Date | string
  }

  export type CustomerAccountUncheckedCreateWithoutSubscriptionsInput = {
    id?: string
    email: string
    fullName: string
    phone?: string | null
    institutionName: string
    slug: string
    academicMode?: string
    defaultLocale?: string
    createdAt?: Date | string
  }

  export type CustomerAccountCreateOrConnectWithoutSubscriptionsInput = {
    where: CustomerAccountWhereUniqueInput
    create: XOR<CustomerAccountCreateWithoutSubscriptionsInput, CustomerAccountUncheckedCreateWithoutSubscriptionsInput>
  }

  export type PlanCreateWithoutSubscriptionsInput = {
    id?: string
    code: string
    name: string
    nameUr: string
    description: string
    descriptionUr: string
    monthlyPricePaisa: number
    annualPricePaisa: number
    maxStudents: number
    maxTeachers: number
    maxStorageBytes: bigint | number
    trialDays?: number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: number
  }

  export type PlanUncheckedCreateWithoutSubscriptionsInput = {
    id?: string
    code: string
    name: string
    nameUr: string
    description: string
    descriptionUr: string
    monthlyPricePaisa: number
    annualPricePaisa: number
    maxStudents: number
    maxTeachers: number
    maxStorageBytes: bigint | number
    trialDays?: number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: boolean
    isCustomPricing?: boolean
    isActive?: boolean
    sortOrder?: number
  }

  export type PlanCreateOrConnectWithoutSubscriptionsInput = {
    where: PlanWhereUniqueInput
    create: XOR<PlanCreateWithoutSubscriptionsInput, PlanUncheckedCreateWithoutSubscriptionsInput>
  }

  export type BillingPaymentCreateWithoutSubscriptionInput = {
    id?: string
    referenceNo: string
    method: $Enums.PaymentMethod
    amountPaisa: number
    status?: $Enums.BillingPaymentStatus
    gatewayTxnId?: string | null
    challanProofUrl?: string | null
    challanRefNo?: string | null
    verifiedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BillingPaymentUncheckedCreateWithoutSubscriptionInput = {
    id?: string
    referenceNo: string
    method: $Enums.PaymentMethod
    amountPaisa: number
    status?: $Enums.BillingPaymentStatus
    gatewayTxnId?: string | null
    challanProofUrl?: string | null
    challanRefNo?: string | null
    verifiedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BillingPaymentCreateOrConnectWithoutSubscriptionInput = {
    where: BillingPaymentWhereUniqueInput
    create: XOR<BillingPaymentCreateWithoutSubscriptionInput, BillingPaymentUncheckedCreateWithoutSubscriptionInput>
  }

  export type BillingPaymentCreateManySubscriptionInputEnvelope = {
    data: BillingPaymentCreateManySubscriptionInput | BillingPaymentCreateManySubscriptionInput[]
    skipDuplicates?: boolean
  }

  export type ProvisioningJobCreateWithoutSubscriptionInput = {
    id?: string
    idempotencyKey: string
    status?: $Enums.ProvisioningStatus
    attempts?: number
    lastError?: string | null
    nextRetryAt?: Date | string | null
    tenantId?: string | null
    portalUrl?: string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ProvisioningJobUncheckedCreateWithoutSubscriptionInput = {
    id?: string
    idempotencyKey: string
    status?: $Enums.ProvisioningStatus
    attempts?: number
    lastError?: string | null
    nextRetryAt?: Date | string | null
    tenantId?: string | null
    portalUrl?: string | null
    completedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ProvisioningJobCreateOrConnectWithoutSubscriptionInput = {
    where: ProvisioningJobWhereUniqueInput
    create: XOR<ProvisioningJobCreateWithoutSubscriptionInput, ProvisioningJobUncheckedCreateWithoutSubscriptionInput>
  }

  export type CustomerAccountUpsertWithoutSubscriptionsInput = {
    update: XOR<CustomerAccountUpdateWithoutSubscriptionsInput, CustomerAccountUncheckedUpdateWithoutSubscriptionsInput>
    create: XOR<CustomerAccountCreateWithoutSubscriptionsInput, CustomerAccountUncheckedCreateWithoutSubscriptionsInput>
    where?: CustomerAccountWhereInput
  }

  export type CustomerAccountUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: CustomerAccountWhereInput
    data: XOR<CustomerAccountUpdateWithoutSubscriptionsInput, CustomerAccountUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type CustomerAccountUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    institutionName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    academicMode?: StringFieldUpdateOperationsInput | string
    defaultLocale?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CustomerAccountUncheckedUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    fullName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    institutionName?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    academicMode?: StringFieldUpdateOperationsInput | string
    defaultLocale?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlanUpsertWithoutSubscriptionsInput = {
    update: XOR<PlanUpdateWithoutSubscriptionsInput, PlanUncheckedUpdateWithoutSubscriptionsInput>
    create: XOR<PlanCreateWithoutSubscriptionsInput, PlanUncheckedCreateWithoutSubscriptionsInput>
    where?: PlanWhereInput
  }

  export type PlanUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: PlanWhereInput
    data: XOR<PlanUpdateWithoutSubscriptionsInput, PlanUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type PlanUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameUr?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    descriptionUr?: StringFieldUpdateOperationsInput | string
    monthlyPricePaisa?: IntFieldUpdateOperationsInput | number
    annualPricePaisa?: IntFieldUpdateOperationsInput | number
    maxStudents?: IntFieldUpdateOperationsInput | number
    maxTeachers?: IntFieldUpdateOperationsInput | number
    maxStorageBytes?: BigIntFieldUpdateOperationsInput | bigint | number
    trialDays?: IntFieldUpdateOperationsInput | number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: BoolFieldUpdateOperationsInput | boolean
    isCustomPricing?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type PlanUncheckedUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameUr?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    descriptionUr?: StringFieldUpdateOperationsInput | string
    monthlyPricePaisa?: IntFieldUpdateOperationsInput | number
    annualPricePaisa?: IntFieldUpdateOperationsInput | number
    maxStudents?: IntFieldUpdateOperationsInput | number
    maxTeachers?: IntFieldUpdateOperationsInput | number
    maxStorageBytes?: BigIntFieldUpdateOperationsInput | bigint | number
    trialDays?: IntFieldUpdateOperationsInput | number
    enabledModules?: JsonNullValueInput | InputJsonValue
    isRecommended?: BoolFieldUpdateOperationsInput | boolean
    isCustomPricing?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
  }

  export type BillingPaymentUpsertWithWhereUniqueWithoutSubscriptionInput = {
    where: BillingPaymentWhereUniqueInput
    update: XOR<BillingPaymentUpdateWithoutSubscriptionInput, BillingPaymentUncheckedUpdateWithoutSubscriptionInput>
    create: XOR<BillingPaymentCreateWithoutSubscriptionInput, BillingPaymentUncheckedCreateWithoutSubscriptionInput>
  }

  export type BillingPaymentUpdateWithWhereUniqueWithoutSubscriptionInput = {
    where: BillingPaymentWhereUniqueInput
    data: XOR<BillingPaymentUpdateWithoutSubscriptionInput, BillingPaymentUncheckedUpdateWithoutSubscriptionInput>
  }

  export type BillingPaymentUpdateManyWithWhereWithoutSubscriptionInput = {
    where: BillingPaymentScalarWhereInput
    data: XOR<BillingPaymentUpdateManyMutationInput, BillingPaymentUncheckedUpdateManyWithoutSubscriptionInput>
  }

  export type BillingPaymentScalarWhereInput = {
    AND?: BillingPaymentScalarWhereInput | BillingPaymentScalarWhereInput[]
    OR?: BillingPaymentScalarWhereInput[]
    NOT?: BillingPaymentScalarWhereInput | BillingPaymentScalarWhereInput[]
    id?: UuidFilter<"BillingPayment"> | string
    subscriptionId?: UuidFilter<"BillingPayment"> | string
    referenceNo?: StringFilter<"BillingPayment"> | string
    method?: EnumPaymentMethodFilter<"BillingPayment"> | $Enums.PaymentMethod
    amountPaisa?: IntFilter<"BillingPayment"> | number
    status?: EnumBillingPaymentStatusFilter<"BillingPayment"> | $Enums.BillingPaymentStatus
    gatewayTxnId?: StringNullableFilter<"BillingPayment"> | string | null
    challanProofUrl?: StringNullableFilter<"BillingPayment"> | string | null
    challanRefNo?: StringNullableFilter<"BillingPayment"> | string | null
    verifiedAt?: DateTimeNullableFilter<"BillingPayment"> | Date | string | null
    createdAt?: DateTimeFilter<"BillingPayment"> | Date | string
  }

  export type ProvisioningJobUpsertWithoutSubscriptionInput = {
    update: XOR<ProvisioningJobUpdateWithoutSubscriptionInput, ProvisioningJobUncheckedUpdateWithoutSubscriptionInput>
    create: XOR<ProvisioningJobCreateWithoutSubscriptionInput, ProvisioningJobUncheckedCreateWithoutSubscriptionInput>
    where?: ProvisioningJobWhereInput
  }

  export type ProvisioningJobUpdateToOneWithWhereWithoutSubscriptionInput = {
    where?: ProvisioningJobWhereInput
    data: XOR<ProvisioningJobUpdateWithoutSubscriptionInput, ProvisioningJobUncheckedUpdateWithoutSubscriptionInput>
  }

  export type ProvisioningJobUpdateWithoutSubscriptionInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumProvisioningStatusFieldUpdateOperationsInput | $Enums.ProvisioningStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProvisioningJobUncheckedUpdateWithoutSubscriptionInput = {
    id?: StringFieldUpdateOperationsInput | string
    idempotencyKey?: StringFieldUpdateOperationsInput | string
    status?: EnumProvisioningStatusFieldUpdateOperationsInput | $Enums.ProvisioningStatus
    attempts?: IntFieldUpdateOperationsInput | number
    lastError?: NullableStringFieldUpdateOperationsInput | string | null
    nextRetryAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionCreateWithoutPaymentsInput = {
    id?: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    customer: CustomerAccountCreateNestedOneWithoutSubscriptionsInput
    plan: PlanCreateNestedOneWithoutSubscriptionsInput
    provisioningJob?: ProvisioningJobCreateNestedOneWithoutSubscriptionInput
  }

  export type SubscriptionUncheckedCreateWithoutPaymentsInput = {
    id?: string
    customerId: string
    planId: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    provisioningJob?: ProvisioningJobUncheckedCreateNestedOneWithoutSubscriptionInput
  }

  export type SubscriptionCreateOrConnectWithoutPaymentsInput = {
    where: SubscriptionWhereUniqueInput
    create: XOR<SubscriptionCreateWithoutPaymentsInput, SubscriptionUncheckedCreateWithoutPaymentsInput>
  }

  export type SubscriptionUpsertWithoutPaymentsInput = {
    update: XOR<SubscriptionUpdateWithoutPaymentsInput, SubscriptionUncheckedUpdateWithoutPaymentsInput>
    create: XOR<SubscriptionCreateWithoutPaymentsInput, SubscriptionUncheckedCreateWithoutPaymentsInput>
    where?: SubscriptionWhereInput
  }

  export type SubscriptionUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: SubscriptionWhereInput
    data: XOR<SubscriptionUpdateWithoutPaymentsInput, SubscriptionUncheckedUpdateWithoutPaymentsInput>
  }

  export type SubscriptionUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    customer?: CustomerAccountUpdateOneRequiredWithoutSubscriptionsNestedInput
    plan?: PlanUpdateOneRequiredWithoutSubscriptionsNestedInput
    provisioningJob?: ProvisioningJobUpdateOneWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    planId?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    provisioningJob?: ProvisioningJobUncheckedUpdateOneWithoutSubscriptionNestedInput
  }

  export type SubscriptionCreateWithoutProvisioningJobInput = {
    id?: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    customer: CustomerAccountCreateNestedOneWithoutSubscriptionsInput
    plan: PlanCreateNestedOneWithoutSubscriptionsInput
    payments?: BillingPaymentCreateNestedManyWithoutSubscriptionInput
  }

  export type SubscriptionUncheckedCreateWithoutProvisioningJobInput = {
    id?: string
    customerId: string
    planId: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: BillingPaymentUncheckedCreateNestedManyWithoutSubscriptionInput
  }

  export type SubscriptionCreateOrConnectWithoutProvisioningJobInput = {
    where: SubscriptionWhereUniqueInput
    create: XOR<SubscriptionCreateWithoutProvisioningJobInput, SubscriptionUncheckedCreateWithoutProvisioningJobInput>
  }

  export type SubscriptionUpsertWithoutProvisioningJobInput = {
    update: XOR<SubscriptionUpdateWithoutProvisioningJobInput, SubscriptionUncheckedUpdateWithoutProvisioningJobInput>
    create: XOR<SubscriptionCreateWithoutProvisioningJobInput, SubscriptionUncheckedCreateWithoutProvisioningJobInput>
    where?: SubscriptionWhereInput
  }

  export type SubscriptionUpdateToOneWithWhereWithoutProvisioningJobInput = {
    where?: SubscriptionWhereInput
    data: XOR<SubscriptionUpdateWithoutProvisioningJobInput, SubscriptionUncheckedUpdateWithoutProvisioningJobInput>
  }

  export type SubscriptionUpdateWithoutProvisioningJobInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    customer?: CustomerAccountUpdateOneRequiredWithoutSubscriptionsNestedInput
    plan?: PlanUpdateOneRequiredWithoutSubscriptionsNestedInput
    payments?: BillingPaymentUpdateManyWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateWithoutProvisioningJobInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    planId?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: BillingPaymentUncheckedUpdateManyWithoutSubscriptionNestedInput
  }

  export type SubscriptionCreateManyPlanInput = {
    id?: string
    customerId: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUpdateWithoutPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    customer?: CustomerAccountUpdateOneRequiredWithoutSubscriptionsNestedInput
    payments?: BillingPaymentUpdateManyWithoutSubscriptionNestedInput
    provisioningJob?: ProvisioningJobUpdateOneWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateWithoutPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: BillingPaymentUncheckedUpdateManyWithoutSubscriptionNestedInput
    provisioningJob?: ProvisioningJobUncheckedUpdateOneWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateManyWithoutPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    customerId?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionCreateManyCustomerInput = {
    id?: string
    planId: string
    tenantId?: string | null
    status?: $Enums.SubscriptionStatus
    billingCycle?: $Enums.BillingCycle
    trialEndsAt?: Date | string | null
    currentPeriodEnd?: Date | string | null
    acceptedTermsAt: Date | string
    portalUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plan?: PlanUpdateOneRequiredWithoutSubscriptionsNestedInput
    payments?: BillingPaymentUpdateManyWithoutSubscriptionNestedInput
    provisioningJob?: ProvisioningJobUpdateOneWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    planId?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: BillingPaymentUncheckedUpdateManyWithoutSubscriptionNestedInput
    provisioningJob?: ProvisioningJobUncheckedUpdateOneWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateManyWithoutCustomerInput = {
    id?: StringFieldUpdateOperationsInput | string
    planId?: StringFieldUpdateOperationsInput | string
    tenantId?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    billingCycle?: EnumBillingCycleFieldUpdateOperationsInput | $Enums.BillingCycle
    trialEndsAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    currentPeriodEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    acceptedTermsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    portalUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingPaymentCreateManySubscriptionInput = {
    id?: string
    referenceNo: string
    method: $Enums.PaymentMethod
    amountPaisa: number
    status?: $Enums.BillingPaymentStatus
    gatewayTxnId?: string | null
    challanProofUrl?: string | null
    challanRefNo?: string | null
    verifiedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type BillingPaymentUpdateWithoutSubscriptionInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceNo?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountPaisa?: IntFieldUpdateOperationsInput | number
    status?: EnumBillingPaymentStatusFieldUpdateOperationsInput | $Enums.BillingPaymentStatus
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    challanProofUrl?: NullableStringFieldUpdateOperationsInput | string | null
    challanRefNo?: NullableStringFieldUpdateOperationsInput | string | null
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingPaymentUncheckedUpdateWithoutSubscriptionInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceNo?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountPaisa?: IntFieldUpdateOperationsInput | number
    status?: EnumBillingPaymentStatusFieldUpdateOperationsInput | $Enums.BillingPaymentStatus
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    challanProofUrl?: NullableStringFieldUpdateOperationsInput | string | null
    challanRefNo?: NullableStringFieldUpdateOperationsInput | string | null
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BillingPaymentUncheckedUpdateManyWithoutSubscriptionInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceNo?: StringFieldUpdateOperationsInput | string
    method?: EnumPaymentMethodFieldUpdateOperationsInput | $Enums.PaymentMethod
    amountPaisa?: IntFieldUpdateOperationsInput | number
    status?: EnumBillingPaymentStatusFieldUpdateOperationsInput | $Enums.BillingPaymentStatus
    gatewayTxnId?: NullableStringFieldUpdateOperationsInput | string | null
    challanProofUrl?: NullableStringFieldUpdateOperationsInput | string | null
    challanRefNo?: NullableStringFieldUpdateOperationsInput | string | null
    verifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}