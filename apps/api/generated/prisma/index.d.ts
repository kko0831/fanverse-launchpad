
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
 * Model Fandom
 * 
 */
export type Fandom = $Result.DefaultSelection<Prisma.$FandomPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Artist
 * 
 */
export type Artist = $Result.DefaultSelection<Prisma.$ArtistPayload>
/**
 * Model CommunityPost
 * 
 */
export type CommunityPost = $Result.DefaultSelection<Prisma.$CommunityPostPayload>
/**
 * Model CommunityComment
 * 
 */
export type CommunityComment = $Result.DefaultSelection<Prisma.$CommunityCommentPayload>
/**
 * Model ArtistMessage
 * 
 */
export type ArtistMessage = $Result.DefaultSelection<Prisma.$ArtistMessagePayload>
/**
 * Model MembershipPlan
 * 
 */
export type MembershipPlan = $Result.DefaultSelection<Prisma.$MembershipPlanPayload>
/**
 * Model Subscription
 * 
 */
export type Subscription = $Result.DefaultSelection<Prisma.$SubscriptionPayload>
/**
 * Model Payment
 * 
 */
export type Payment = $Result.DefaultSelection<Prisma.$PaymentPayload>
/**
 * Model Report
 * 
 */
export type Report = $Result.DefaultSelection<Prisma.$ReportPayload>
/**
 * Model ModerationAction
 * 
 */
export type ModerationAction = $Result.DefaultSelection<Prisma.$ModerationActionPayload>
/**
 * Model ArtistSelection
 * 
 */
export type ArtistSelection = $Result.DefaultSelection<Prisma.$ArtistSelectionPayload>
/**
 * Model MessageRecipient
 * 
 */
export type MessageRecipient = $Result.DefaultSelection<Prisma.$MessageRecipientPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  FAN: 'FAN',
  ARTIST: 'ARTIST',
  ADMIN: 'ADMIN'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const SubscriptionStatus: {
  ACTIVE: 'ACTIVE',
  PAST_DUE: 'PAST_DUE',
  CANCELED: 'CANCELED'
};

export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus]


export const PaymentStatus: {
  PAID: 'PAID',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED'
};

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus]


export const ReportTargetType: {
  POST: 'POST',
  COMMENT: 'COMMENT',
  USER: 'USER'
};

export type ReportTargetType = (typeof ReportTargetType)[keyof typeof ReportTargetType]


export const ReportStatus: {
  OPEN: 'OPEN',
  CLOSED: 'CLOSED'
};

export type ReportStatus = (typeof ReportStatus)[keyof typeof ReportStatus]


export const ModerationActionType: {
  HIDE: 'HIDE',
  WARN: 'WARN',
  SUSPEND: 'SUSPEND'
};

export type ModerationActionType = (typeof ModerationActionType)[keyof typeof ModerationActionType]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type SubscriptionStatus = $Enums.SubscriptionStatus

export const SubscriptionStatus: typeof $Enums.SubscriptionStatus

export type PaymentStatus = $Enums.PaymentStatus

export const PaymentStatus: typeof $Enums.PaymentStatus

export type ReportTargetType = $Enums.ReportTargetType

export const ReportTargetType: typeof $Enums.ReportTargetType

export type ReportStatus = $Enums.ReportStatus

export const ReportStatus: typeof $Enums.ReportStatus

export type ModerationActionType = $Enums.ModerationActionType

export const ModerationActionType: typeof $Enums.ModerationActionType

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Fandoms
 * const fandoms = await prisma.fandom.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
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
   * // Fetch zero or more Fandoms
   * const fandoms = await prisma.fandom.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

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


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.fandom`: Exposes CRUD operations for the **Fandom** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Fandoms
    * const fandoms = await prisma.fandom.findMany()
    * ```
    */
  get fandom(): Prisma.FandomDelegate<ExtArgs>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs>;

  /**
   * `prisma.artist`: Exposes CRUD operations for the **Artist** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Artists
    * const artists = await prisma.artist.findMany()
    * ```
    */
  get artist(): Prisma.ArtistDelegate<ExtArgs>;

  /**
   * `prisma.communityPost`: Exposes CRUD operations for the **CommunityPost** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CommunityPosts
    * const communityPosts = await prisma.communityPost.findMany()
    * ```
    */
  get communityPost(): Prisma.CommunityPostDelegate<ExtArgs>;

  /**
   * `prisma.communityComment`: Exposes CRUD operations for the **CommunityComment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CommunityComments
    * const communityComments = await prisma.communityComment.findMany()
    * ```
    */
  get communityComment(): Prisma.CommunityCommentDelegate<ExtArgs>;

  /**
   * `prisma.artistMessage`: Exposes CRUD operations for the **ArtistMessage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ArtistMessages
    * const artistMessages = await prisma.artistMessage.findMany()
    * ```
    */
  get artistMessage(): Prisma.ArtistMessageDelegate<ExtArgs>;

  /**
   * `prisma.membershipPlan`: Exposes CRUD operations for the **MembershipPlan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MembershipPlans
    * const membershipPlans = await prisma.membershipPlan.findMany()
    * ```
    */
  get membershipPlan(): Prisma.MembershipPlanDelegate<ExtArgs>;

  /**
   * `prisma.subscription`: Exposes CRUD operations for the **Subscription** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Subscriptions
    * const subscriptions = await prisma.subscription.findMany()
    * ```
    */
  get subscription(): Prisma.SubscriptionDelegate<ExtArgs>;

  /**
   * `prisma.payment`: Exposes CRUD operations for the **Payment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Payments
    * const payments = await prisma.payment.findMany()
    * ```
    */
  get payment(): Prisma.PaymentDelegate<ExtArgs>;

  /**
   * `prisma.report`: Exposes CRUD operations for the **Report** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Reports
    * const reports = await prisma.report.findMany()
    * ```
    */
  get report(): Prisma.ReportDelegate<ExtArgs>;

  /**
   * `prisma.moderationAction`: Exposes CRUD operations for the **ModerationAction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ModerationActions
    * const moderationActions = await prisma.moderationAction.findMany()
    * ```
    */
  get moderationAction(): Prisma.ModerationActionDelegate<ExtArgs>;

  /**
   * `prisma.artistSelection`: Exposes CRUD operations for the **ArtistSelection** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ArtistSelections
    * const artistSelections = await prisma.artistSelection.findMany()
    * ```
    */
  get artistSelection(): Prisma.ArtistSelectionDelegate<ExtArgs>;

  /**
   * `prisma.messageRecipient`: Exposes CRUD operations for the **MessageRecipient** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MessageRecipients
    * const messageRecipients = await prisma.messageRecipient.findMany()
    * ```
    */
  get messageRecipient(): Prisma.MessageRecipientDelegate<ExtArgs>;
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
  export import NotFoundError = runtime.NotFoundError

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
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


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
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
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
    Fandom: 'Fandom',
    User: 'User',
    Artist: 'Artist',
    CommunityPost: 'CommunityPost',
    CommunityComment: 'CommunityComment',
    ArtistMessage: 'ArtistMessage',
    MembershipPlan: 'MembershipPlan',
    Subscription: 'Subscription',
    Payment: 'Payment',
    Report: 'Report',
    ModerationAction: 'ModerationAction',
    ArtistSelection: 'ArtistSelection',
    MessageRecipient: 'MessageRecipient'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "fandom" | "user" | "artist" | "communityPost" | "communityComment" | "artistMessage" | "membershipPlan" | "subscription" | "payment" | "report" | "moderationAction" | "artistSelection" | "messageRecipient"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Fandom: {
        payload: Prisma.$FandomPayload<ExtArgs>
        fields: Prisma.FandomFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FandomFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FandomFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload>
          }
          findFirst: {
            args: Prisma.FandomFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FandomFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload>
          }
          findMany: {
            args: Prisma.FandomFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload>[]
          }
          create: {
            args: Prisma.FandomCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload>
          }
          createMany: {
            args: Prisma.FandomCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FandomCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload>[]
          }
          delete: {
            args: Prisma.FandomDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload>
          }
          update: {
            args: Prisma.FandomUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload>
          }
          deleteMany: {
            args: Prisma.FandomDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FandomUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FandomUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FandomPayload>
          }
          aggregate: {
            args: Prisma.FandomAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFandom>
          }
          groupBy: {
            args: Prisma.FandomGroupByArgs<ExtArgs>
            result: $Utils.Optional<FandomGroupByOutputType>[]
          }
          count: {
            args: Prisma.FandomCountArgs<ExtArgs>
            result: $Utils.Optional<FandomCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Artist: {
        payload: Prisma.$ArtistPayload<ExtArgs>
        fields: Prisma.ArtistFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArtistFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArtistFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          findFirst: {
            args: Prisma.ArtistFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArtistFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          findMany: {
            args: Prisma.ArtistFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>[]
          }
          create: {
            args: Prisma.ArtistCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          createMany: {
            args: Prisma.ArtistCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArtistCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>[]
          }
          delete: {
            args: Prisma.ArtistDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          update: {
            args: Prisma.ArtistUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          deleteMany: {
            args: Prisma.ArtistDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArtistUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArtistUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistPayload>
          }
          aggregate: {
            args: Prisma.ArtistAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArtist>
          }
          groupBy: {
            args: Prisma.ArtistGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArtistGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArtistCountArgs<ExtArgs>
            result: $Utils.Optional<ArtistCountAggregateOutputType> | number
          }
        }
      }
      CommunityPost: {
        payload: Prisma.$CommunityPostPayload<ExtArgs>
        fields: Prisma.CommunityPostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CommunityPostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CommunityPostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload>
          }
          findFirst: {
            args: Prisma.CommunityPostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CommunityPostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload>
          }
          findMany: {
            args: Prisma.CommunityPostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload>[]
          }
          create: {
            args: Prisma.CommunityPostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload>
          }
          createMany: {
            args: Prisma.CommunityPostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CommunityPostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload>[]
          }
          delete: {
            args: Prisma.CommunityPostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload>
          }
          update: {
            args: Prisma.CommunityPostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload>
          }
          deleteMany: {
            args: Prisma.CommunityPostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CommunityPostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CommunityPostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityPostPayload>
          }
          aggregate: {
            args: Prisma.CommunityPostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCommunityPost>
          }
          groupBy: {
            args: Prisma.CommunityPostGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommunityPostGroupByOutputType>[]
          }
          count: {
            args: Prisma.CommunityPostCountArgs<ExtArgs>
            result: $Utils.Optional<CommunityPostCountAggregateOutputType> | number
          }
        }
      }
      CommunityComment: {
        payload: Prisma.$CommunityCommentPayload<ExtArgs>
        fields: Prisma.CommunityCommentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CommunityCommentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CommunityCommentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload>
          }
          findFirst: {
            args: Prisma.CommunityCommentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CommunityCommentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload>
          }
          findMany: {
            args: Prisma.CommunityCommentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload>[]
          }
          create: {
            args: Prisma.CommunityCommentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload>
          }
          createMany: {
            args: Prisma.CommunityCommentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CommunityCommentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload>[]
          }
          delete: {
            args: Prisma.CommunityCommentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload>
          }
          update: {
            args: Prisma.CommunityCommentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload>
          }
          deleteMany: {
            args: Prisma.CommunityCommentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CommunityCommentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CommunityCommentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CommunityCommentPayload>
          }
          aggregate: {
            args: Prisma.CommunityCommentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCommunityComment>
          }
          groupBy: {
            args: Prisma.CommunityCommentGroupByArgs<ExtArgs>
            result: $Utils.Optional<CommunityCommentGroupByOutputType>[]
          }
          count: {
            args: Prisma.CommunityCommentCountArgs<ExtArgs>
            result: $Utils.Optional<CommunityCommentCountAggregateOutputType> | number
          }
        }
      }
      ArtistMessage: {
        payload: Prisma.$ArtistMessagePayload<ExtArgs>
        fields: Prisma.ArtistMessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArtistMessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArtistMessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload>
          }
          findFirst: {
            args: Prisma.ArtistMessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArtistMessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload>
          }
          findMany: {
            args: Prisma.ArtistMessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload>[]
          }
          create: {
            args: Prisma.ArtistMessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload>
          }
          createMany: {
            args: Prisma.ArtistMessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArtistMessageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload>[]
          }
          delete: {
            args: Prisma.ArtistMessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload>
          }
          update: {
            args: Prisma.ArtistMessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload>
          }
          deleteMany: {
            args: Prisma.ArtistMessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArtistMessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArtistMessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistMessagePayload>
          }
          aggregate: {
            args: Prisma.ArtistMessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArtistMessage>
          }
          groupBy: {
            args: Prisma.ArtistMessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArtistMessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArtistMessageCountArgs<ExtArgs>
            result: $Utils.Optional<ArtistMessageCountAggregateOutputType> | number
          }
        }
      }
      MembershipPlan: {
        payload: Prisma.$MembershipPlanPayload<ExtArgs>
        fields: Prisma.MembershipPlanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MembershipPlanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MembershipPlanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload>
          }
          findFirst: {
            args: Prisma.MembershipPlanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MembershipPlanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload>
          }
          findMany: {
            args: Prisma.MembershipPlanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload>[]
          }
          create: {
            args: Prisma.MembershipPlanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload>
          }
          createMany: {
            args: Prisma.MembershipPlanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MembershipPlanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload>[]
          }
          delete: {
            args: Prisma.MembershipPlanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload>
          }
          update: {
            args: Prisma.MembershipPlanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload>
          }
          deleteMany: {
            args: Prisma.MembershipPlanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MembershipPlanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MembershipPlanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MembershipPlanPayload>
          }
          aggregate: {
            args: Prisma.MembershipPlanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMembershipPlan>
          }
          groupBy: {
            args: Prisma.MembershipPlanGroupByArgs<ExtArgs>
            result: $Utils.Optional<MembershipPlanGroupByOutputType>[]
          }
          count: {
            args: Prisma.MembershipPlanCountArgs<ExtArgs>
            result: $Utils.Optional<MembershipPlanCountAggregateOutputType> | number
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
      Payment: {
        payload: Prisma.$PaymentPayload<ExtArgs>
        fields: Prisma.PaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          findFirst: {
            args: Prisma.PaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          findMany: {
            args: Prisma.PaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          create: {
            args: Prisma.PaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          createMany: {
            args: Prisma.PaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          delete: {
            args: Prisma.PaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          update: {
            args: Prisma.PaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          deleteMany: {
            args: Prisma.PaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          aggregate: {
            args: Prisma.PaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayment>
          }
          groupBy: {
            args: Prisma.PaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentCountAggregateOutputType> | number
          }
        }
      }
      Report: {
        payload: Prisma.$ReportPayload<ExtArgs>
        fields: Prisma.ReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          findFirst: {
            args: Prisma.ReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          findMany: {
            args: Prisma.ReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          create: {
            args: Prisma.ReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          createMany: {
            args: Prisma.ReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>[]
          }
          delete: {
            args: Prisma.ReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          update: {
            args: Prisma.ReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          deleteMany: {
            args: Prisma.ReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReportPayload>
          }
          aggregate: {
            args: Prisma.ReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReport>
          }
          groupBy: {
            args: Prisma.ReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReportCountArgs<ExtArgs>
            result: $Utils.Optional<ReportCountAggregateOutputType> | number
          }
        }
      }
      ModerationAction: {
        payload: Prisma.$ModerationActionPayload<ExtArgs>
        fields: Prisma.ModerationActionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ModerationActionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ModerationActionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload>
          }
          findFirst: {
            args: Prisma.ModerationActionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ModerationActionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload>
          }
          findMany: {
            args: Prisma.ModerationActionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload>[]
          }
          create: {
            args: Prisma.ModerationActionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload>
          }
          createMany: {
            args: Prisma.ModerationActionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ModerationActionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload>[]
          }
          delete: {
            args: Prisma.ModerationActionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload>
          }
          update: {
            args: Prisma.ModerationActionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload>
          }
          deleteMany: {
            args: Prisma.ModerationActionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ModerationActionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ModerationActionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModerationActionPayload>
          }
          aggregate: {
            args: Prisma.ModerationActionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateModerationAction>
          }
          groupBy: {
            args: Prisma.ModerationActionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ModerationActionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ModerationActionCountArgs<ExtArgs>
            result: $Utils.Optional<ModerationActionCountAggregateOutputType> | number
          }
        }
      }
      ArtistSelection: {
        payload: Prisma.$ArtistSelectionPayload<ExtArgs>
        fields: Prisma.ArtistSelectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArtistSelectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArtistSelectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload>
          }
          findFirst: {
            args: Prisma.ArtistSelectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArtistSelectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload>
          }
          findMany: {
            args: Prisma.ArtistSelectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload>[]
          }
          create: {
            args: Prisma.ArtistSelectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload>
          }
          createMany: {
            args: Prisma.ArtistSelectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArtistSelectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload>[]
          }
          delete: {
            args: Prisma.ArtistSelectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload>
          }
          update: {
            args: Prisma.ArtistSelectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload>
          }
          deleteMany: {
            args: Prisma.ArtistSelectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArtistSelectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArtistSelectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArtistSelectionPayload>
          }
          aggregate: {
            args: Prisma.ArtistSelectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArtistSelection>
          }
          groupBy: {
            args: Prisma.ArtistSelectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArtistSelectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArtistSelectionCountArgs<ExtArgs>
            result: $Utils.Optional<ArtistSelectionCountAggregateOutputType> | number
          }
        }
      }
      MessageRecipient: {
        payload: Prisma.$MessageRecipientPayload<ExtArgs>
        fields: Prisma.MessageRecipientFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MessageRecipientFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MessageRecipientFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload>
          }
          findFirst: {
            args: Prisma.MessageRecipientFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MessageRecipientFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload>
          }
          findMany: {
            args: Prisma.MessageRecipientFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload>[]
          }
          create: {
            args: Prisma.MessageRecipientCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload>
          }
          createMany: {
            args: Prisma.MessageRecipientCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MessageRecipientCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload>[]
          }
          delete: {
            args: Prisma.MessageRecipientDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload>
          }
          update: {
            args: Prisma.MessageRecipientUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload>
          }
          deleteMany: {
            args: Prisma.MessageRecipientDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MessageRecipientUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MessageRecipientUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MessageRecipientPayload>
          }
          aggregate: {
            args: Prisma.MessageRecipientAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMessageRecipient>
          }
          groupBy: {
            args: Prisma.MessageRecipientGroupByArgs<ExtArgs>
            result: $Utils.Optional<MessageRecipientGroupByOutputType>[]
          }
          count: {
            args: Prisma.MessageRecipientCountArgs<ExtArgs>
            result: $Utils.Optional<MessageRecipientCountAggregateOutputType> | number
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
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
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
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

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

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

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
   * Count Type FandomCountOutputType
   */

  export type FandomCountOutputType = {
    artists: number
    plans: number
    posts: number
    messages: number
  }

  export type FandomCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artists?: boolean | FandomCountOutputTypeCountArtistsArgs
    plans?: boolean | FandomCountOutputTypeCountPlansArgs
    posts?: boolean | FandomCountOutputTypeCountPostsArgs
    messages?: boolean | FandomCountOutputTypeCountMessagesArgs
  }

  // Custom InputTypes
  /**
   * FandomCountOutputType without action
   */
  export type FandomCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FandomCountOutputType
     */
    select?: FandomCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FandomCountOutputType without action
   */
  export type FandomCountOutputTypeCountArtistsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistWhereInput
  }

  /**
   * FandomCountOutputType without action
   */
  export type FandomCountOutputTypeCountPlansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MembershipPlanWhereInput
  }

  /**
   * FandomCountOutputType without action
   */
  export type FandomCountOutputTypeCountPostsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommunityPostWhereInput
  }

  /**
   * FandomCountOutputType without action
   */
  export type FandomCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistMessageWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    posts: number
    comments: number
    subscriptions: number
    payments: number
    reports: number
    moderationActions: number
    artistSelections: number
    messageRecipients: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    posts?: boolean | UserCountOutputTypeCountPostsArgs
    comments?: boolean | UserCountOutputTypeCountCommentsArgs
    subscriptions?: boolean | UserCountOutputTypeCountSubscriptionsArgs
    payments?: boolean | UserCountOutputTypeCountPaymentsArgs
    reports?: boolean | UserCountOutputTypeCountReportsArgs
    moderationActions?: boolean | UserCountOutputTypeCountModerationActionsArgs
    artistSelections?: boolean | UserCountOutputTypeCountArtistSelectionsArgs
    messageRecipients?: boolean | UserCountOutputTypeCountMessageRecipientsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPostsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommunityPostWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCommentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommunityCommentWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSubscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SubscriptionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountReportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReportWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountModerationActionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ModerationActionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountArtistSelectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistSelectionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountMessageRecipientsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MessageRecipientWhereInput
  }


  /**
   * Count Type ArtistCountOutputType
   */

  export type ArtistCountOutputType = {
    messages: number
    selectedByUsers: number
  }

  export type ArtistCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | ArtistCountOutputTypeCountMessagesArgs
    selectedByUsers?: boolean | ArtistCountOutputTypeCountSelectedByUsersArgs
  }

  // Custom InputTypes
  /**
   * ArtistCountOutputType without action
   */
  export type ArtistCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistCountOutputType
     */
    select?: ArtistCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArtistCountOutputType without action
   */
  export type ArtistCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistMessageWhereInput
  }

  /**
   * ArtistCountOutputType without action
   */
  export type ArtistCountOutputTypeCountSelectedByUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistSelectionWhereInput
  }


  /**
   * Count Type CommunityPostCountOutputType
   */

  export type CommunityPostCountOutputType = {
    comments: number
  }

  export type CommunityPostCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    comments?: boolean | CommunityPostCountOutputTypeCountCommentsArgs
  }

  // Custom InputTypes
  /**
   * CommunityPostCountOutputType without action
   */
  export type CommunityPostCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPostCountOutputType
     */
    select?: CommunityPostCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CommunityPostCountOutputType without action
   */
  export type CommunityPostCountOutputTypeCountCommentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommunityCommentWhereInput
  }


  /**
   * Count Type ArtistMessageCountOutputType
   */

  export type ArtistMessageCountOutputType = {
    recipients: number
  }

  export type ArtistMessageCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    recipients?: boolean | ArtistMessageCountOutputTypeCountRecipientsArgs
  }

  // Custom InputTypes
  /**
   * ArtistMessageCountOutputType without action
   */
  export type ArtistMessageCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessageCountOutputType
     */
    select?: ArtistMessageCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArtistMessageCountOutputType without action
   */
  export type ArtistMessageCountOutputTypeCountRecipientsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MessageRecipientWhereInput
  }


  /**
   * Count Type MembershipPlanCountOutputType
   */

  export type MembershipPlanCountOutputType = {
    subscriptions: number
  }

  export type MembershipPlanCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    subscriptions?: boolean | MembershipPlanCountOutputTypeCountSubscriptionsArgs
  }

  // Custom InputTypes
  /**
   * MembershipPlanCountOutputType without action
   */
  export type MembershipPlanCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlanCountOutputType
     */
    select?: MembershipPlanCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MembershipPlanCountOutputType without action
   */
  export type MembershipPlanCountOutputTypeCountSubscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    where?: PaymentWhereInput
  }


  /**
   * Count Type ReportCountOutputType
   */

  export type ReportCountOutputType = {
    actions: number
  }

  export type ReportCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    actions?: boolean | ReportCountOutputTypeCountActionsArgs
  }

  // Custom InputTypes
  /**
   * ReportCountOutputType without action
   */
  export type ReportCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReportCountOutputType
     */
    select?: ReportCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ReportCountOutputType without action
   */
  export type ReportCountOutputTypeCountActionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ModerationActionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Fandom
   */

  export type AggregateFandom = {
    _count: FandomCountAggregateOutputType | null
    _min: FandomMinAggregateOutputType | null
    _max: FandomMaxAggregateOutputType | null
  }

  export type FandomMinAggregateOutputType = {
    id: string | null
    name: string | null
    locale: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FandomMaxAggregateOutputType = {
    id: string | null
    name: string | null
    locale: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FandomCountAggregateOutputType = {
    id: number
    name: number
    locale: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FandomMinAggregateInputType = {
    id?: true
    name?: true
    locale?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FandomMaxAggregateInputType = {
    id?: true
    name?: true
    locale?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FandomCountAggregateInputType = {
    id?: true
    name?: true
    locale?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FandomAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fandom to aggregate.
     */
    where?: FandomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fandoms to fetch.
     */
    orderBy?: FandomOrderByWithRelationInput | FandomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FandomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fandoms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fandoms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Fandoms
    **/
    _count?: true | FandomCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FandomMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FandomMaxAggregateInputType
  }

  export type GetFandomAggregateType<T extends FandomAggregateArgs> = {
        [P in keyof T & keyof AggregateFandom]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFandom[P]>
      : GetScalarType<T[P], AggregateFandom[P]>
  }




  export type FandomGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FandomWhereInput
    orderBy?: FandomOrderByWithAggregationInput | FandomOrderByWithAggregationInput[]
    by: FandomScalarFieldEnum[] | FandomScalarFieldEnum
    having?: FandomScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FandomCountAggregateInputType | true
    _min?: FandomMinAggregateInputType
    _max?: FandomMaxAggregateInputType
  }

  export type FandomGroupByOutputType = {
    id: string
    name: string
    locale: string
    status: string
    createdAt: Date
    updatedAt: Date
    _count: FandomCountAggregateOutputType | null
    _min: FandomMinAggregateOutputType | null
    _max: FandomMaxAggregateOutputType | null
  }

  type GetFandomGroupByPayload<T extends FandomGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FandomGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FandomGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FandomGroupByOutputType[P]>
            : GetScalarType<T[P], FandomGroupByOutputType[P]>
        }
      >
    >


  export type FandomSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    locale?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    artists?: boolean | Fandom$artistsArgs<ExtArgs>
    plans?: boolean | Fandom$plansArgs<ExtArgs>
    posts?: boolean | Fandom$postsArgs<ExtArgs>
    messages?: boolean | Fandom$messagesArgs<ExtArgs>
    _count?: boolean | FandomCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fandom"]>

  export type FandomSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    locale?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["fandom"]>

  export type FandomSelectScalar = {
    id?: boolean
    name?: boolean
    locale?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FandomInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    artists?: boolean | Fandom$artistsArgs<ExtArgs>
    plans?: boolean | Fandom$plansArgs<ExtArgs>
    posts?: boolean | Fandom$postsArgs<ExtArgs>
    messages?: boolean | Fandom$messagesArgs<ExtArgs>
    _count?: boolean | FandomCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FandomIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $FandomPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Fandom"
    objects: {
      artists: Prisma.$ArtistPayload<ExtArgs>[]
      plans: Prisma.$MembershipPlanPayload<ExtArgs>[]
      posts: Prisma.$CommunityPostPayload<ExtArgs>[]
      messages: Prisma.$ArtistMessagePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      locale: string
      status: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["fandom"]>
    composites: {}
  }

  type FandomGetPayload<S extends boolean | null | undefined | FandomDefaultArgs> = $Result.GetResult<Prisma.$FandomPayload, S>

  type FandomCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FandomFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FandomCountAggregateInputType | true
    }

  export interface FandomDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Fandom'], meta: { name: 'Fandom' } }
    /**
     * Find zero or one Fandom that matches the filter.
     * @param {FandomFindUniqueArgs} args - Arguments to find a Fandom
     * @example
     * // Get one Fandom
     * const fandom = await prisma.fandom.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FandomFindUniqueArgs>(args: SelectSubset<T, FandomFindUniqueArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Fandom that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FandomFindUniqueOrThrowArgs} args - Arguments to find a Fandom
     * @example
     * // Get one Fandom
     * const fandom = await prisma.fandom.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FandomFindUniqueOrThrowArgs>(args: SelectSubset<T, FandomFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Fandom that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FandomFindFirstArgs} args - Arguments to find a Fandom
     * @example
     * // Get one Fandom
     * const fandom = await prisma.fandom.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FandomFindFirstArgs>(args?: SelectSubset<T, FandomFindFirstArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Fandom that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FandomFindFirstOrThrowArgs} args - Arguments to find a Fandom
     * @example
     * // Get one Fandom
     * const fandom = await prisma.fandom.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FandomFindFirstOrThrowArgs>(args?: SelectSubset<T, FandomFindFirstOrThrowArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Fandoms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FandomFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Fandoms
     * const fandoms = await prisma.fandom.findMany()
     * 
     * // Get first 10 Fandoms
     * const fandoms = await prisma.fandom.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fandomWithIdOnly = await prisma.fandom.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FandomFindManyArgs>(args?: SelectSubset<T, FandomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Fandom.
     * @param {FandomCreateArgs} args - Arguments to create a Fandom.
     * @example
     * // Create one Fandom
     * const Fandom = await prisma.fandom.create({
     *   data: {
     *     // ... data to create a Fandom
     *   }
     * })
     * 
     */
    create<T extends FandomCreateArgs>(args: SelectSubset<T, FandomCreateArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Fandoms.
     * @param {FandomCreateManyArgs} args - Arguments to create many Fandoms.
     * @example
     * // Create many Fandoms
     * const fandom = await prisma.fandom.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FandomCreateManyArgs>(args?: SelectSubset<T, FandomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Fandoms and returns the data saved in the database.
     * @param {FandomCreateManyAndReturnArgs} args - Arguments to create many Fandoms.
     * @example
     * // Create many Fandoms
     * const fandom = await prisma.fandom.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Fandoms and only return the `id`
     * const fandomWithIdOnly = await prisma.fandom.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FandomCreateManyAndReturnArgs>(args?: SelectSubset<T, FandomCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Fandom.
     * @param {FandomDeleteArgs} args - Arguments to delete one Fandom.
     * @example
     * // Delete one Fandom
     * const Fandom = await prisma.fandom.delete({
     *   where: {
     *     // ... filter to delete one Fandom
     *   }
     * })
     * 
     */
    delete<T extends FandomDeleteArgs>(args: SelectSubset<T, FandomDeleteArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Fandom.
     * @param {FandomUpdateArgs} args - Arguments to update one Fandom.
     * @example
     * // Update one Fandom
     * const fandom = await prisma.fandom.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FandomUpdateArgs>(args: SelectSubset<T, FandomUpdateArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Fandoms.
     * @param {FandomDeleteManyArgs} args - Arguments to filter Fandoms to delete.
     * @example
     * // Delete a few Fandoms
     * const { count } = await prisma.fandom.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FandomDeleteManyArgs>(args?: SelectSubset<T, FandomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Fandoms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FandomUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Fandoms
     * const fandom = await prisma.fandom.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FandomUpdateManyArgs>(args: SelectSubset<T, FandomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Fandom.
     * @param {FandomUpsertArgs} args - Arguments to update or create a Fandom.
     * @example
     * // Update or create a Fandom
     * const fandom = await prisma.fandom.upsert({
     *   create: {
     *     // ... data to create a Fandom
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Fandom we want to update
     *   }
     * })
     */
    upsert<T extends FandomUpsertArgs>(args: SelectSubset<T, FandomUpsertArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Fandoms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FandomCountArgs} args - Arguments to filter Fandoms to count.
     * @example
     * // Count the number of Fandoms
     * const count = await prisma.fandom.count({
     *   where: {
     *     // ... the filter for the Fandoms we want to count
     *   }
     * })
    **/
    count<T extends FandomCountArgs>(
      args?: Subset<T, FandomCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FandomCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Fandom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FandomAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FandomAggregateArgs>(args: Subset<T, FandomAggregateArgs>): Prisma.PrismaPromise<GetFandomAggregateType<T>>

    /**
     * Group by Fandom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FandomGroupByArgs} args - Group by arguments.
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
      T extends FandomGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FandomGroupByArgs['orderBy'] }
        : { orderBy?: FandomGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FandomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFandomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Fandom model
   */
  readonly fields: FandomFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Fandom.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FandomClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    artists<T extends Fandom$artistsArgs<ExtArgs> = {}>(args?: Subset<T, Fandom$artistsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findMany"> | Null>
    plans<T extends Fandom$plansArgs<ExtArgs> = {}>(args?: Subset<T, Fandom$plansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findMany"> | Null>
    posts<T extends Fandom$postsArgs<ExtArgs> = {}>(args?: Subset<T, Fandom$postsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "findMany"> | Null>
    messages<T extends Fandom$messagesArgs<ExtArgs> = {}>(args?: Subset<T, Fandom$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Fandom model
   */ 
  interface FandomFieldRefs {
    readonly id: FieldRef<"Fandom", 'String'>
    readonly name: FieldRef<"Fandom", 'String'>
    readonly locale: FieldRef<"Fandom", 'String'>
    readonly status: FieldRef<"Fandom", 'String'>
    readonly createdAt: FieldRef<"Fandom", 'DateTime'>
    readonly updatedAt: FieldRef<"Fandom", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Fandom findUnique
   */
  export type FandomFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * Filter, which Fandom to fetch.
     */
    where: FandomWhereUniqueInput
  }

  /**
   * Fandom findUniqueOrThrow
   */
  export type FandomFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * Filter, which Fandom to fetch.
     */
    where: FandomWhereUniqueInput
  }

  /**
   * Fandom findFirst
   */
  export type FandomFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * Filter, which Fandom to fetch.
     */
    where?: FandomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fandoms to fetch.
     */
    orderBy?: FandomOrderByWithRelationInput | FandomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fandoms.
     */
    cursor?: FandomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fandoms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fandoms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fandoms.
     */
    distinct?: FandomScalarFieldEnum | FandomScalarFieldEnum[]
  }

  /**
   * Fandom findFirstOrThrow
   */
  export type FandomFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * Filter, which Fandom to fetch.
     */
    where?: FandomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fandoms to fetch.
     */
    orderBy?: FandomOrderByWithRelationInput | FandomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Fandoms.
     */
    cursor?: FandomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fandoms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fandoms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Fandoms.
     */
    distinct?: FandomScalarFieldEnum | FandomScalarFieldEnum[]
  }

  /**
   * Fandom findMany
   */
  export type FandomFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * Filter, which Fandoms to fetch.
     */
    where?: FandomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Fandoms to fetch.
     */
    orderBy?: FandomOrderByWithRelationInput | FandomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Fandoms.
     */
    cursor?: FandomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Fandoms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Fandoms.
     */
    skip?: number
    distinct?: FandomScalarFieldEnum | FandomScalarFieldEnum[]
  }

  /**
   * Fandom create
   */
  export type FandomCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * The data needed to create a Fandom.
     */
    data: XOR<FandomCreateInput, FandomUncheckedCreateInput>
  }

  /**
   * Fandom createMany
   */
  export type FandomCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Fandoms.
     */
    data: FandomCreateManyInput | FandomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fandom createManyAndReturn
   */
  export type FandomCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Fandoms.
     */
    data: FandomCreateManyInput | FandomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Fandom update
   */
  export type FandomUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * The data needed to update a Fandom.
     */
    data: XOR<FandomUpdateInput, FandomUncheckedUpdateInput>
    /**
     * Choose, which Fandom to update.
     */
    where: FandomWhereUniqueInput
  }

  /**
   * Fandom updateMany
   */
  export type FandomUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Fandoms.
     */
    data: XOR<FandomUpdateManyMutationInput, FandomUncheckedUpdateManyInput>
    /**
     * Filter which Fandoms to update
     */
    where?: FandomWhereInput
  }

  /**
   * Fandom upsert
   */
  export type FandomUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * The filter to search for the Fandom to update in case it exists.
     */
    where: FandomWhereUniqueInput
    /**
     * In case the Fandom found by the `where` argument doesn't exist, create a new Fandom with this data.
     */
    create: XOR<FandomCreateInput, FandomUncheckedCreateInput>
    /**
     * In case the Fandom was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FandomUpdateInput, FandomUncheckedUpdateInput>
  }

  /**
   * Fandom delete
   */
  export type FandomDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
    /**
     * Filter which Fandom to delete.
     */
    where: FandomWhereUniqueInput
  }

  /**
   * Fandom deleteMany
   */
  export type FandomDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Fandoms to delete
     */
    where?: FandomWhereInput
  }

  /**
   * Fandom.artists
   */
  export type Fandom$artistsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    where?: ArtistWhereInput
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    cursor?: ArtistWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtistScalarFieldEnum | ArtistScalarFieldEnum[]
  }

  /**
   * Fandom.plans
   */
  export type Fandom$plansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    where?: MembershipPlanWhereInput
    orderBy?: MembershipPlanOrderByWithRelationInput | MembershipPlanOrderByWithRelationInput[]
    cursor?: MembershipPlanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MembershipPlanScalarFieldEnum | MembershipPlanScalarFieldEnum[]
  }

  /**
   * Fandom.posts
   */
  export type Fandom$postsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    where?: CommunityPostWhereInput
    orderBy?: CommunityPostOrderByWithRelationInput | CommunityPostOrderByWithRelationInput[]
    cursor?: CommunityPostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommunityPostScalarFieldEnum | CommunityPostScalarFieldEnum[]
  }

  /**
   * Fandom.messages
   */
  export type Fandom$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    where?: ArtistMessageWhereInput
    orderBy?: ArtistMessageOrderByWithRelationInput | ArtistMessageOrderByWithRelationInput[]
    cursor?: ArtistMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtistMessageScalarFieldEnum | ArtistMessageScalarFieldEnum[]
  }

  /**
   * Fandom without action
   */
  export type FandomDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Fandom
     */
    select?: FandomSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FandomInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    nickname: string | null
    countryCode: string | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    nickname: string | null
    countryCode: string | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    nickname: number
    countryCode: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    nickname?: true
    countryCode?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    nickname?: true
    countryCode?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    nickname?: true
    countryCode?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    nickname: string
    countryCode: string | null
    role: $Enums.UserRole
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    nickname?: boolean
    countryCode?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    posts?: boolean | User$postsArgs<ExtArgs>
    comments?: boolean | User$commentsArgs<ExtArgs>
    subscriptions?: boolean | User$subscriptionsArgs<ExtArgs>
    payments?: boolean | User$paymentsArgs<ExtArgs>
    reports?: boolean | User$reportsArgs<ExtArgs>
    moderationActions?: boolean | User$moderationActionsArgs<ExtArgs>
    artistSelections?: boolean | User$artistSelectionsArgs<ExtArgs>
    messageRecipients?: boolean | User$messageRecipientsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    nickname?: boolean
    countryCode?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    nickname?: boolean
    countryCode?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    posts?: boolean | User$postsArgs<ExtArgs>
    comments?: boolean | User$commentsArgs<ExtArgs>
    subscriptions?: boolean | User$subscriptionsArgs<ExtArgs>
    payments?: boolean | User$paymentsArgs<ExtArgs>
    reports?: boolean | User$reportsArgs<ExtArgs>
    moderationActions?: boolean | User$moderationActionsArgs<ExtArgs>
    artistSelections?: boolean | User$artistSelectionsArgs<ExtArgs>
    messageRecipients?: boolean | User$messageRecipientsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      posts: Prisma.$CommunityPostPayload<ExtArgs>[]
      comments: Prisma.$CommunityCommentPayload<ExtArgs>[]
      subscriptions: Prisma.$SubscriptionPayload<ExtArgs>[]
      payments: Prisma.$PaymentPayload<ExtArgs>[]
      reports: Prisma.$ReportPayload<ExtArgs>[]
      moderationActions: Prisma.$ModerationActionPayload<ExtArgs>[]
      artistSelections: Prisma.$ArtistSelectionPayload<ExtArgs>[]
      messageRecipients: Prisma.$MessageRecipientPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      nickname: string
      countryCode: string | null
      role: $Enums.UserRole
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    posts<T extends User$postsArgs<ExtArgs> = {}>(args?: Subset<T, User$postsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "findMany"> | Null>
    comments<T extends User$commentsArgs<ExtArgs> = {}>(args?: Subset<T, User$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "findMany"> | Null>
    subscriptions<T extends User$subscriptionsArgs<ExtArgs> = {}>(args?: Subset<T, User$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findMany"> | Null>
    payments<T extends User$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, User$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany"> | Null>
    reports<T extends User$reportsArgs<ExtArgs> = {}>(args?: Subset<T, User$reportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findMany"> | Null>
    moderationActions<T extends User$moderationActionsArgs<ExtArgs> = {}>(args?: Subset<T, User$moderationActionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findMany"> | Null>
    artistSelections<T extends User$artistSelectionsArgs<ExtArgs> = {}>(args?: Subset<T, User$artistSelectionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "findMany"> | Null>
    messageRecipients<T extends User$messageRecipientsArgs<ExtArgs> = {}>(args?: Subset<T, User$messageRecipientsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the User model
   */ 
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly nickname: FieldRef<"User", 'String'>
    readonly countryCode: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
  }

  /**
   * User.posts
   */
  export type User$postsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    where?: CommunityPostWhereInput
    orderBy?: CommunityPostOrderByWithRelationInput | CommunityPostOrderByWithRelationInput[]
    cursor?: CommunityPostWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommunityPostScalarFieldEnum | CommunityPostScalarFieldEnum[]
  }

  /**
   * User.comments
   */
  export type User$commentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    where?: CommunityCommentWhereInput
    orderBy?: CommunityCommentOrderByWithRelationInput | CommunityCommentOrderByWithRelationInput[]
    cursor?: CommunityCommentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommunityCommentScalarFieldEnum | CommunityCommentScalarFieldEnum[]
  }

  /**
   * User.subscriptions
   */
  export type User$subscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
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
   * User.payments
   */
  export type User$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    where?: PaymentWhereInput
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    cursor?: PaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * User.reports
   */
  export type User$reportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    where?: ReportWhereInput
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    cursor?: ReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * User.moderationActions
   */
  export type User$moderationActionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    where?: ModerationActionWhereInput
    orderBy?: ModerationActionOrderByWithRelationInput | ModerationActionOrderByWithRelationInput[]
    cursor?: ModerationActionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ModerationActionScalarFieldEnum | ModerationActionScalarFieldEnum[]
  }

  /**
   * User.artistSelections
   */
  export type User$artistSelectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    where?: ArtistSelectionWhereInput
    orderBy?: ArtistSelectionOrderByWithRelationInput | ArtistSelectionOrderByWithRelationInput[]
    cursor?: ArtistSelectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtistSelectionScalarFieldEnum | ArtistSelectionScalarFieldEnum[]
  }

  /**
   * User.messageRecipients
   */
  export type User$messageRecipientsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    where?: MessageRecipientWhereInput
    orderBy?: MessageRecipientOrderByWithRelationInput | MessageRecipientOrderByWithRelationInput[]
    cursor?: MessageRecipientWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MessageRecipientScalarFieldEnum | MessageRecipientScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Artist
   */

  export type AggregateArtist = {
    _count: ArtistCountAggregateOutputType | null
    _min: ArtistMinAggregateOutputType | null
    _max: ArtistMaxAggregateOutputType | null
  }

  export type ArtistMinAggregateOutputType = {
    id: string | null
    fandomId: string | null
    displayName: string | null
    profileImageUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArtistMaxAggregateOutputType = {
    id: string | null
    fandomId: string | null
    displayName: string | null
    profileImageUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArtistCountAggregateOutputType = {
    id: number
    fandomId: number
    displayName: number
    profileImageUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ArtistMinAggregateInputType = {
    id?: true
    fandomId?: true
    displayName?: true
    profileImageUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArtistMaxAggregateInputType = {
    id?: true
    fandomId?: true
    displayName?: true
    profileImageUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArtistCountAggregateInputType = {
    id?: true
    fandomId?: true
    displayName?: true
    profileImageUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ArtistAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Artist to aggregate.
     */
    where?: ArtistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artists to fetch.
     */
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArtistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Artists
    **/
    _count?: true | ArtistCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArtistMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArtistMaxAggregateInputType
  }

  export type GetArtistAggregateType<T extends ArtistAggregateArgs> = {
        [P in keyof T & keyof AggregateArtist]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArtist[P]>
      : GetScalarType<T[P], AggregateArtist[P]>
  }




  export type ArtistGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistWhereInput
    orderBy?: ArtistOrderByWithAggregationInput | ArtistOrderByWithAggregationInput[]
    by: ArtistScalarFieldEnum[] | ArtistScalarFieldEnum
    having?: ArtistScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArtistCountAggregateInputType | true
    _min?: ArtistMinAggregateInputType
    _max?: ArtistMaxAggregateInputType
  }

  export type ArtistGroupByOutputType = {
    id: string
    fandomId: string
    displayName: string
    profileImageUrl: string | null
    createdAt: Date
    updatedAt: Date
    _count: ArtistCountAggregateOutputType | null
    _min: ArtistMinAggregateOutputType | null
    _max: ArtistMaxAggregateOutputType | null
  }

  type GetArtistGroupByPayload<T extends ArtistGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArtistGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArtistGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArtistGroupByOutputType[P]>
            : GetScalarType<T[P], ArtistGroupByOutputType[P]>
        }
      >
    >


  export type ArtistSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fandomId?: boolean
    displayName?: boolean
    profileImageUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    messages?: boolean | Artist$messagesArgs<ExtArgs>
    selectedByUsers?: boolean | Artist$selectedByUsersArgs<ExtArgs>
    _count?: boolean | ArtistCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artist"]>

  export type ArtistSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fandomId?: boolean
    displayName?: boolean
    profileImageUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artist"]>

  export type ArtistSelectScalar = {
    id?: boolean
    fandomId?: boolean
    displayName?: boolean
    profileImageUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ArtistInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    messages?: boolean | Artist$messagesArgs<ExtArgs>
    selectedByUsers?: boolean | Artist$selectedByUsersArgs<ExtArgs>
    _count?: boolean | ArtistCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ArtistIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
  }

  export type $ArtistPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Artist"
    objects: {
      fandom: Prisma.$FandomPayload<ExtArgs>
      messages: Prisma.$ArtistMessagePayload<ExtArgs>[]
      selectedByUsers: Prisma.$ArtistSelectionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fandomId: string
      displayName: string
      profileImageUrl: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["artist"]>
    composites: {}
  }

  type ArtistGetPayload<S extends boolean | null | undefined | ArtistDefaultArgs> = $Result.GetResult<Prisma.$ArtistPayload, S>

  type ArtistCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ArtistFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ArtistCountAggregateInputType | true
    }

  export interface ArtistDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Artist'], meta: { name: 'Artist' } }
    /**
     * Find zero or one Artist that matches the filter.
     * @param {ArtistFindUniqueArgs} args - Arguments to find a Artist
     * @example
     * // Get one Artist
     * const artist = await prisma.artist.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArtistFindUniqueArgs>(args: SelectSubset<T, ArtistFindUniqueArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Artist that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ArtistFindUniqueOrThrowArgs} args - Arguments to find a Artist
     * @example
     * // Get one Artist
     * const artist = await prisma.artist.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArtistFindUniqueOrThrowArgs>(args: SelectSubset<T, ArtistFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Artist that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistFindFirstArgs} args - Arguments to find a Artist
     * @example
     * // Get one Artist
     * const artist = await prisma.artist.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArtistFindFirstArgs>(args?: SelectSubset<T, ArtistFindFirstArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Artist that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistFindFirstOrThrowArgs} args - Arguments to find a Artist
     * @example
     * // Get one Artist
     * const artist = await prisma.artist.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArtistFindFirstOrThrowArgs>(args?: SelectSubset<T, ArtistFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Artists that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Artists
     * const artists = await prisma.artist.findMany()
     * 
     * // Get first 10 Artists
     * const artists = await prisma.artist.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const artistWithIdOnly = await prisma.artist.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArtistFindManyArgs>(args?: SelectSubset<T, ArtistFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Artist.
     * @param {ArtistCreateArgs} args - Arguments to create a Artist.
     * @example
     * // Create one Artist
     * const Artist = await prisma.artist.create({
     *   data: {
     *     // ... data to create a Artist
     *   }
     * })
     * 
     */
    create<T extends ArtistCreateArgs>(args: SelectSubset<T, ArtistCreateArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Artists.
     * @param {ArtistCreateManyArgs} args - Arguments to create many Artists.
     * @example
     * // Create many Artists
     * const artist = await prisma.artist.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArtistCreateManyArgs>(args?: SelectSubset<T, ArtistCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Artists and returns the data saved in the database.
     * @param {ArtistCreateManyAndReturnArgs} args - Arguments to create many Artists.
     * @example
     * // Create many Artists
     * const artist = await prisma.artist.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Artists and only return the `id`
     * const artistWithIdOnly = await prisma.artist.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArtistCreateManyAndReturnArgs>(args?: SelectSubset<T, ArtistCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Artist.
     * @param {ArtistDeleteArgs} args - Arguments to delete one Artist.
     * @example
     * // Delete one Artist
     * const Artist = await prisma.artist.delete({
     *   where: {
     *     // ... filter to delete one Artist
     *   }
     * })
     * 
     */
    delete<T extends ArtistDeleteArgs>(args: SelectSubset<T, ArtistDeleteArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Artist.
     * @param {ArtistUpdateArgs} args - Arguments to update one Artist.
     * @example
     * // Update one Artist
     * const artist = await prisma.artist.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArtistUpdateArgs>(args: SelectSubset<T, ArtistUpdateArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Artists.
     * @param {ArtistDeleteManyArgs} args - Arguments to filter Artists to delete.
     * @example
     * // Delete a few Artists
     * const { count } = await prisma.artist.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArtistDeleteManyArgs>(args?: SelectSubset<T, ArtistDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Artists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Artists
     * const artist = await prisma.artist.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArtistUpdateManyArgs>(args: SelectSubset<T, ArtistUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Artist.
     * @param {ArtistUpsertArgs} args - Arguments to update or create a Artist.
     * @example
     * // Update or create a Artist
     * const artist = await prisma.artist.upsert({
     *   create: {
     *     // ... data to create a Artist
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Artist we want to update
     *   }
     * })
     */
    upsert<T extends ArtistUpsertArgs>(args: SelectSubset<T, ArtistUpsertArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Artists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistCountArgs} args - Arguments to filter Artists to count.
     * @example
     * // Count the number of Artists
     * const count = await prisma.artist.count({
     *   where: {
     *     // ... the filter for the Artists we want to count
     *   }
     * })
    **/
    count<T extends ArtistCountArgs>(
      args?: Subset<T, ArtistCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArtistCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Artist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ArtistAggregateArgs>(args: Subset<T, ArtistAggregateArgs>): Prisma.PrismaPromise<GetArtistAggregateType<T>>

    /**
     * Group by Artist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistGroupByArgs} args - Group by arguments.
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
      T extends ArtistGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArtistGroupByArgs['orderBy'] }
        : { orderBy?: ArtistGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ArtistGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArtistGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Artist model
   */
  readonly fields: ArtistFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Artist.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArtistClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fandom<T extends FandomDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FandomDefaultArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    messages<T extends Artist$messagesArgs<ExtArgs> = {}>(args?: Subset<T, Artist$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "findMany"> | Null>
    selectedByUsers<T extends Artist$selectedByUsersArgs<ExtArgs> = {}>(args?: Subset<T, Artist$selectedByUsersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Artist model
   */ 
  interface ArtistFieldRefs {
    readonly id: FieldRef<"Artist", 'String'>
    readonly fandomId: FieldRef<"Artist", 'String'>
    readonly displayName: FieldRef<"Artist", 'String'>
    readonly profileImageUrl: FieldRef<"Artist", 'String'>
    readonly createdAt: FieldRef<"Artist", 'DateTime'>
    readonly updatedAt: FieldRef<"Artist", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Artist findUnique
   */
  export type ArtistFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artist to fetch.
     */
    where: ArtistWhereUniqueInput
  }

  /**
   * Artist findUniqueOrThrow
   */
  export type ArtistFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artist to fetch.
     */
    where: ArtistWhereUniqueInput
  }

  /**
   * Artist findFirst
   */
  export type ArtistFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artist to fetch.
     */
    where?: ArtistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artists to fetch.
     */
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Artists.
     */
    cursor?: ArtistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Artists.
     */
    distinct?: ArtistScalarFieldEnum | ArtistScalarFieldEnum[]
  }

  /**
   * Artist findFirstOrThrow
   */
  export type ArtistFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artist to fetch.
     */
    where?: ArtistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artists to fetch.
     */
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Artists.
     */
    cursor?: ArtistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Artists.
     */
    distinct?: ArtistScalarFieldEnum | ArtistScalarFieldEnum[]
  }

  /**
   * Artist findMany
   */
  export type ArtistFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter, which Artists to fetch.
     */
    where?: ArtistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Artists to fetch.
     */
    orderBy?: ArtistOrderByWithRelationInput | ArtistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Artists.
     */
    cursor?: ArtistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Artists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Artists.
     */
    skip?: number
    distinct?: ArtistScalarFieldEnum | ArtistScalarFieldEnum[]
  }

  /**
   * Artist create
   */
  export type ArtistCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * The data needed to create a Artist.
     */
    data: XOR<ArtistCreateInput, ArtistUncheckedCreateInput>
  }

  /**
   * Artist createMany
   */
  export type ArtistCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Artists.
     */
    data: ArtistCreateManyInput | ArtistCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Artist createManyAndReturn
   */
  export type ArtistCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Artists.
     */
    data: ArtistCreateManyInput | ArtistCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Artist update
   */
  export type ArtistUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * The data needed to update a Artist.
     */
    data: XOR<ArtistUpdateInput, ArtistUncheckedUpdateInput>
    /**
     * Choose, which Artist to update.
     */
    where: ArtistWhereUniqueInput
  }

  /**
   * Artist updateMany
   */
  export type ArtistUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Artists.
     */
    data: XOR<ArtistUpdateManyMutationInput, ArtistUncheckedUpdateManyInput>
    /**
     * Filter which Artists to update
     */
    where?: ArtistWhereInput
  }

  /**
   * Artist upsert
   */
  export type ArtistUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * The filter to search for the Artist to update in case it exists.
     */
    where: ArtistWhereUniqueInput
    /**
     * In case the Artist found by the `where` argument doesn't exist, create a new Artist with this data.
     */
    create: XOR<ArtistCreateInput, ArtistUncheckedCreateInput>
    /**
     * In case the Artist was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArtistUpdateInput, ArtistUncheckedUpdateInput>
  }

  /**
   * Artist delete
   */
  export type ArtistDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
    /**
     * Filter which Artist to delete.
     */
    where: ArtistWhereUniqueInput
  }

  /**
   * Artist deleteMany
   */
  export type ArtistDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Artists to delete
     */
    where?: ArtistWhereInput
  }

  /**
   * Artist.messages
   */
  export type Artist$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    where?: ArtistMessageWhereInput
    orderBy?: ArtistMessageOrderByWithRelationInput | ArtistMessageOrderByWithRelationInput[]
    cursor?: ArtistMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtistMessageScalarFieldEnum | ArtistMessageScalarFieldEnum[]
  }

  /**
   * Artist.selectedByUsers
   */
  export type Artist$selectedByUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    where?: ArtistSelectionWhereInput
    orderBy?: ArtistSelectionOrderByWithRelationInput | ArtistSelectionOrderByWithRelationInput[]
    cursor?: ArtistSelectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArtistSelectionScalarFieldEnum | ArtistSelectionScalarFieldEnum[]
  }

  /**
   * Artist without action
   */
  export type ArtistDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Artist
     */
    select?: ArtistSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistInclude<ExtArgs> | null
  }


  /**
   * Model CommunityPost
   */

  export type AggregateCommunityPost = {
    _count: CommunityPostCountAggregateOutputType | null
    _avg: CommunityPostAvgAggregateOutputType | null
    _sum: CommunityPostSumAggregateOutputType | null
    _min: CommunityPostMinAggregateOutputType | null
    _max: CommunityPostMaxAggregateOutputType | null
  }

  export type CommunityPostAvgAggregateOutputType = {
    likeCount: number | null
    commentCount: number | null
  }

  export type CommunityPostSumAggregateOutputType = {
    likeCount: number | null
    commentCount: number | null
  }

  export type CommunityPostMinAggregateOutputType = {
    id: string | null
    fandomId: string | null
    authorUserId: string | null
    body: string | null
    likeCount: number | null
    commentCount: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommunityPostMaxAggregateOutputType = {
    id: string | null
    fandomId: string | null
    authorUserId: string | null
    body: string | null
    likeCount: number | null
    commentCount: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CommunityPostCountAggregateOutputType = {
    id: number
    fandomId: number
    authorUserId: number
    body: number
    mediaUrls: number
    likeCount: number
    commentCount: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CommunityPostAvgAggregateInputType = {
    likeCount?: true
    commentCount?: true
  }

  export type CommunityPostSumAggregateInputType = {
    likeCount?: true
    commentCount?: true
  }

  export type CommunityPostMinAggregateInputType = {
    id?: true
    fandomId?: true
    authorUserId?: true
    body?: true
    likeCount?: true
    commentCount?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommunityPostMaxAggregateInputType = {
    id?: true
    fandomId?: true
    authorUserId?: true
    body?: true
    likeCount?: true
    commentCount?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CommunityPostCountAggregateInputType = {
    id?: true
    fandomId?: true
    authorUserId?: true
    body?: true
    mediaUrls?: true
    likeCount?: true
    commentCount?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CommunityPostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommunityPost to aggregate.
     */
    where?: CommunityPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityPosts to fetch.
     */
    orderBy?: CommunityPostOrderByWithRelationInput | CommunityPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CommunityPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CommunityPosts
    **/
    _count?: true | CommunityPostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CommunityPostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CommunityPostSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommunityPostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommunityPostMaxAggregateInputType
  }

  export type GetCommunityPostAggregateType<T extends CommunityPostAggregateArgs> = {
        [P in keyof T & keyof AggregateCommunityPost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCommunityPost[P]>
      : GetScalarType<T[P], AggregateCommunityPost[P]>
  }




  export type CommunityPostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommunityPostWhereInput
    orderBy?: CommunityPostOrderByWithAggregationInput | CommunityPostOrderByWithAggregationInput[]
    by: CommunityPostScalarFieldEnum[] | CommunityPostScalarFieldEnum
    having?: CommunityPostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommunityPostCountAggregateInputType | true
    _avg?: CommunityPostAvgAggregateInputType
    _sum?: CommunityPostSumAggregateInputType
    _min?: CommunityPostMinAggregateInputType
    _max?: CommunityPostMaxAggregateInputType
  }

  export type CommunityPostGroupByOutputType = {
    id: string
    fandomId: string
    authorUserId: string
    body: string
    mediaUrls: string[]
    likeCount: number
    commentCount: number
    createdAt: Date
    updatedAt: Date
    _count: CommunityPostCountAggregateOutputType | null
    _avg: CommunityPostAvgAggregateOutputType | null
    _sum: CommunityPostSumAggregateOutputType | null
    _min: CommunityPostMinAggregateOutputType | null
    _max: CommunityPostMaxAggregateOutputType | null
  }

  type GetCommunityPostGroupByPayload<T extends CommunityPostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommunityPostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommunityPostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommunityPostGroupByOutputType[P]>
            : GetScalarType<T[P], CommunityPostGroupByOutputType[P]>
        }
      >
    >


  export type CommunityPostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fandomId?: boolean
    authorUserId?: boolean
    body?: boolean
    mediaUrls?: boolean
    likeCount?: boolean
    commentCount?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
    comments?: boolean | CommunityPost$commentsArgs<ExtArgs>
    _count?: boolean | CommunityPostCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["communityPost"]>

  export type CommunityPostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fandomId?: boolean
    authorUserId?: boolean
    body?: boolean
    mediaUrls?: boolean
    likeCount?: boolean
    commentCount?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["communityPost"]>

  export type CommunityPostSelectScalar = {
    id?: boolean
    fandomId?: boolean
    authorUserId?: boolean
    body?: boolean
    mediaUrls?: boolean
    likeCount?: boolean
    commentCount?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CommunityPostInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
    comments?: boolean | CommunityPost$commentsArgs<ExtArgs>
    _count?: boolean | CommunityPostCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CommunityPostIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $CommunityPostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CommunityPost"
    objects: {
      fandom: Prisma.$FandomPayload<ExtArgs>
      author: Prisma.$UserPayload<ExtArgs>
      comments: Prisma.$CommunityCommentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fandomId: string
      authorUserId: string
      body: string
      mediaUrls: string[]
      likeCount: number
      commentCount: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["communityPost"]>
    composites: {}
  }

  type CommunityPostGetPayload<S extends boolean | null | undefined | CommunityPostDefaultArgs> = $Result.GetResult<Prisma.$CommunityPostPayload, S>

  type CommunityPostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CommunityPostFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CommunityPostCountAggregateInputType | true
    }

  export interface CommunityPostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CommunityPost'], meta: { name: 'CommunityPost' } }
    /**
     * Find zero or one CommunityPost that matches the filter.
     * @param {CommunityPostFindUniqueArgs} args - Arguments to find a CommunityPost
     * @example
     * // Get one CommunityPost
     * const communityPost = await prisma.communityPost.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CommunityPostFindUniqueArgs>(args: SelectSubset<T, CommunityPostFindUniqueArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CommunityPost that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CommunityPostFindUniqueOrThrowArgs} args - Arguments to find a CommunityPost
     * @example
     * // Get one CommunityPost
     * const communityPost = await prisma.communityPost.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CommunityPostFindUniqueOrThrowArgs>(args: SelectSubset<T, CommunityPostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CommunityPost that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityPostFindFirstArgs} args - Arguments to find a CommunityPost
     * @example
     * // Get one CommunityPost
     * const communityPost = await prisma.communityPost.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CommunityPostFindFirstArgs>(args?: SelectSubset<T, CommunityPostFindFirstArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CommunityPost that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityPostFindFirstOrThrowArgs} args - Arguments to find a CommunityPost
     * @example
     * // Get one CommunityPost
     * const communityPost = await prisma.communityPost.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CommunityPostFindFirstOrThrowArgs>(args?: SelectSubset<T, CommunityPostFindFirstOrThrowArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CommunityPosts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityPostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CommunityPosts
     * const communityPosts = await prisma.communityPost.findMany()
     * 
     * // Get first 10 CommunityPosts
     * const communityPosts = await prisma.communityPost.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const communityPostWithIdOnly = await prisma.communityPost.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CommunityPostFindManyArgs>(args?: SelectSubset<T, CommunityPostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CommunityPost.
     * @param {CommunityPostCreateArgs} args - Arguments to create a CommunityPost.
     * @example
     * // Create one CommunityPost
     * const CommunityPost = await prisma.communityPost.create({
     *   data: {
     *     // ... data to create a CommunityPost
     *   }
     * })
     * 
     */
    create<T extends CommunityPostCreateArgs>(args: SelectSubset<T, CommunityPostCreateArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CommunityPosts.
     * @param {CommunityPostCreateManyArgs} args - Arguments to create many CommunityPosts.
     * @example
     * // Create many CommunityPosts
     * const communityPost = await prisma.communityPost.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CommunityPostCreateManyArgs>(args?: SelectSubset<T, CommunityPostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CommunityPosts and returns the data saved in the database.
     * @param {CommunityPostCreateManyAndReturnArgs} args - Arguments to create many CommunityPosts.
     * @example
     * // Create many CommunityPosts
     * const communityPost = await prisma.communityPost.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CommunityPosts and only return the `id`
     * const communityPostWithIdOnly = await prisma.communityPost.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CommunityPostCreateManyAndReturnArgs>(args?: SelectSubset<T, CommunityPostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CommunityPost.
     * @param {CommunityPostDeleteArgs} args - Arguments to delete one CommunityPost.
     * @example
     * // Delete one CommunityPost
     * const CommunityPost = await prisma.communityPost.delete({
     *   where: {
     *     // ... filter to delete one CommunityPost
     *   }
     * })
     * 
     */
    delete<T extends CommunityPostDeleteArgs>(args: SelectSubset<T, CommunityPostDeleteArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CommunityPost.
     * @param {CommunityPostUpdateArgs} args - Arguments to update one CommunityPost.
     * @example
     * // Update one CommunityPost
     * const communityPost = await prisma.communityPost.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CommunityPostUpdateArgs>(args: SelectSubset<T, CommunityPostUpdateArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CommunityPosts.
     * @param {CommunityPostDeleteManyArgs} args - Arguments to filter CommunityPosts to delete.
     * @example
     * // Delete a few CommunityPosts
     * const { count } = await prisma.communityPost.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CommunityPostDeleteManyArgs>(args?: SelectSubset<T, CommunityPostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CommunityPosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityPostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CommunityPosts
     * const communityPost = await prisma.communityPost.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CommunityPostUpdateManyArgs>(args: SelectSubset<T, CommunityPostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CommunityPost.
     * @param {CommunityPostUpsertArgs} args - Arguments to update or create a CommunityPost.
     * @example
     * // Update or create a CommunityPost
     * const communityPost = await prisma.communityPost.upsert({
     *   create: {
     *     // ... data to create a CommunityPost
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CommunityPost we want to update
     *   }
     * })
     */
    upsert<T extends CommunityPostUpsertArgs>(args: SelectSubset<T, CommunityPostUpsertArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CommunityPosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityPostCountArgs} args - Arguments to filter CommunityPosts to count.
     * @example
     * // Count the number of CommunityPosts
     * const count = await prisma.communityPost.count({
     *   where: {
     *     // ... the filter for the CommunityPosts we want to count
     *   }
     * })
    **/
    count<T extends CommunityPostCountArgs>(
      args?: Subset<T, CommunityPostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommunityPostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CommunityPost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityPostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CommunityPostAggregateArgs>(args: Subset<T, CommunityPostAggregateArgs>): Prisma.PrismaPromise<GetCommunityPostAggregateType<T>>

    /**
     * Group by CommunityPost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityPostGroupByArgs} args - Group by arguments.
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
      T extends CommunityPostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CommunityPostGroupByArgs['orderBy'] }
        : { orderBy?: CommunityPostGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CommunityPostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommunityPostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CommunityPost model
   */
  readonly fields: CommunityPostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CommunityPost.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CommunityPostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fandom<T extends FandomDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FandomDefaultArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    author<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    comments<T extends CommunityPost$commentsArgs<ExtArgs> = {}>(args?: Subset<T, CommunityPost$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the CommunityPost model
   */ 
  interface CommunityPostFieldRefs {
    readonly id: FieldRef<"CommunityPost", 'String'>
    readonly fandomId: FieldRef<"CommunityPost", 'String'>
    readonly authorUserId: FieldRef<"CommunityPost", 'String'>
    readonly body: FieldRef<"CommunityPost", 'String'>
    readonly mediaUrls: FieldRef<"CommunityPost", 'String[]'>
    readonly likeCount: FieldRef<"CommunityPost", 'Int'>
    readonly commentCount: FieldRef<"CommunityPost", 'Int'>
    readonly createdAt: FieldRef<"CommunityPost", 'DateTime'>
    readonly updatedAt: FieldRef<"CommunityPost", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CommunityPost findUnique
   */
  export type CommunityPostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * Filter, which CommunityPost to fetch.
     */
    where: CommunityPostWhereUniqueInput
  }

  /**
   * CommunityPost findUniqueOrThrow
   */
  export type CommunityPostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * Filter, which CommunityPost to fetch.
     */
    where: CommunityPostWhereUniqueInput
  }

  /**
   * CommunityPost findFirst
   */
  export type CommunityPostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * Filter, which CommunityPost to fetch.
     */
    where?: CommunityPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityPosts to fetch.
     */
    orderBy?: CommunityPostOrderByWithRelationInput | CommunityPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommunityPosts.
     */
    cursor?: CommunityPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommunityPosts.
     */
    distinct?: CommunityPostScalarFieldEnum | CommunityPostScalarFieldEnum[]
  }

  /**
   * CommunityPost findFirstOrThrow
   */
  export type CommunityPostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * Filter, which CommunityPost to fetch.
     */
    where?: CommunityPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityPosts to fetch.
     */
    orderBy?: CommunityPostOrderByWithRelationInput | CommunityPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommunityPosts.
     */
    cursor?: CommunityPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityPosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommunityPosts.
     */
    distinct?: CommunityPostScalarFieldEnum | CommunityPostScalarFieldEnum[]
  }

  /**
   * CommunityPost findMany
   */
  export type CommunityPostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * Filter, which CommunityPosts to fetch.
     */
    where?: CommunityPostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityPosts to fetch.
     */
    orderBy?: CommunityPostOrderByWithRelationInput | CommunityPostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CommunityPosts.
     */
    cursor?: CommunityPostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityPosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityPosts.
     */
    skip?: number
    distinct?: CommunityPostScalarFieldEnum | CommunityPostScalarFieldEnum[]
  }

  /**
   * CommunityPost create
   */
  export type CommunityPostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * The data needed to create a CommunityPost.
     */
    data: XOR<CommunityPostCreateInput, CommunityPostUncheckedCreateInput>
  }

  /**
   * CommunityPost createMany
   */
  export type CommunityPostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CommunityPosts.
     */
    data: CommunityPostCreateManyInput | CommunityPostCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CommunityPost createManyAndReturn
   */
  export type CommunityPostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CommunityPosts.
     */
    data: CommunityPostCreateManyInput | CommunityPostCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CommunityPost update
   */
  export type CommunityPostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * The data needed to update a CommunityPost.
     */
    data: XOR<CommunityPostUpdateInput, CommunityPostUncheckedUpdateInput>
    /**
     * Choose, which CommunityPost to update.
     */
    where: CommunityPostWhereUniqueInput
  }

  /**
   * CommunityPost updateMany
   */
  export type CommunityPostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CommunityPosts.
     */
    data: XOR<CommunityPostUpdateManyMutationInput, CommunityPostUncheckedUpdateManyInput>
    /**
     * Filter which CommunityPosts to update
     */
    where?: CommunityPostWhereInput
  }

  /**
   * CommunityPost upsert
   */
  export type CommunityPostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * The filter to search for the CommunityPost to update in case it exists.
     */
    where: CommunityPostWhereUniqueInput
    /**
     * In case the CommunityPost found by the `where` argument doesn't exist, create a new CommunityPost with this data.
     */
    create: XOR<CommunityPostCreateInput, CommunityPostUncheckedCreateInput>
    /**
     * In case the CommunityPost was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CommunityPostUpdateInput, CommunityPostUncheckedUpdateInput>
  }

  /**
   * CommunityPost delete
   */
  export type CommunityPostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
    /**
     * Filter which CommunityPost to delete.
     */
    where: CommunityPostWhereUniqueInput
  }

  /**
   * CommunityPost deleteMany
   */
  export type CommunityPostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommunityPosts to delete
     */
    where?: CommunityPostWhereInput
  }

  /**
   * CommunityPost.comments
   */
  export type CommunityPost$commentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    where?: CommunityCommentWhereInput
    orderBy?: CommunityCommentOrderByWithRelationInput | CommunityCommentOrderByWithRelationInput[]
    cursor?: CommunityCommentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CommunityCommentScalarFieldEnum | CommunityCommentScalarFieldEnum[]
  }

  /**
   * CommunityPost without action
   */
  export type CommunityPostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityPost
     */
    select?: CommunityPostSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityPostInclude<ExtArgs> | null
  }


  /**
   * Model CommunityComment
   */

  export type AggregateCommunityComment = {
    _count: CommunityCommentCountAggregateOutputType | null
    _min: CommunityCommentMinAggregateOutputType | null
    _max: CommunityCommentMaxAggregateOutputType | null
  }

  export type CommunityCommentMinAggregateOutputType = {
    id: string | null
    postId: string | null
    authorUserId: string | null
    body: string | null
    createdAt: Date | null
  }

  export type CommunityCommentMaxAggregateOutputType = {
    id: string | null
    postId: string | null
    authorUserId: string | null
    body: string | null
    createdAt: Date | null
  }

  export type CommunityCommentCountAggregateOutputType = {
    id: number
    postId: number
    authorUserId: number
    body: number
    createdAt: number
    _all: number
  }


  export type CommunityCommentMinAggregateInputType = {
    id?: true
    postId?: true
    authorUserId?: true
    body?: true
    createdAt?: true
  }

  export type CommunityCommentMaxAggregateInputType = {
    id?: true
    postId?: true
    authorUserId?: true
    body?: true
    createdAt?: true
  }

  export type CommunityCommentCountAggregateInputType = {
    id?: true
    postId?: true
    authorUserId?: true
    body?: true
    createdAt?: true
    _all?: true
  }

  export type CommunityCommentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommunityComment to aggregate.
     */
    where?: CommunityCommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityComments to fetch.
     */
    orderBy?: CommunityCommentOrderByWithRelationInput | CommunityCommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CommunityCommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityComments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityComments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CommunityComments
    **/
    _count?: true | CommunityCommentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CommunityCommentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CommunityCommentMaxAggregateInputType
  }

  export type GetCommunityCommentAggregateType<T extends CommunityCommentAggregateArgs> = {
        [P in keyof T & keyof AggregateCommunityComment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCommunityComment[P]>
      : GetScalarType<T[P], AggregateCommunityComment[P]>
  }




  export type CommunityCommentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CommunityCommentWhereInput
    orderBy?: CommunityCommentOrderByWithAggregationInput | CommunityCommentOrderByWithAggregationInput[]
    by: CommunityCommentScalarFieldEnum[] | CommunityCommentScalarFieldEnum
    having?: CommunityCommentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CommunityCommentCountAggregateInputType | true
    _min?: CommunityCommentMinAggregateInputType
    _max?: CommunityCommentMaxAggregateInputType
  }

  export type CommunityCommentGroupByOutputType = {
    id: string
    postId: string
    authorUserId: string
    body: string
    createdAt: Date
    _count: CommunityCommentCountAggregateOutputType | null
    _min: CommunityCommentMinAggregateOutputType | null
    _max: CommunityCommentMaxAggregateOutputType | null
  }

  type GetCommunityCommentGroupByPayload<T extends CommunityCommentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CommunityCommentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CommunityCommentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CommunityCommentGroupByOutputType[P]>
            : GetScalarType<T[P], CommunityCommentGroupByOutputType[P]>
        }
      >
    >


  export type CommunityCommentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    postId?: boolean
    authorUserId?: boolean
    body?: boolean
    createdAt?: boolean
    post?: boolean | CommunityPostDefaultArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["communityComment"]>

  export type CommunityCommentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    postId?: boolean
    authorUserId?: boolean
    body?: boolean
    createdAt?: boolean
    post?: boolean | CommunityPostDefaultArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["communityComment"]>

  export type CommunityCommentSelectScalar = {
    id?: boolean
    postId?: boolean
    authorUserId?: boolean
    body?: boolean
    createdAt?: boolean
  }

  export type CommunityCommentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | CommunityPostDefaultArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type CommunityCommentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    post?: boolean | CommunityPostDefaultArgs<ExtArgs>
    author?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $CommunityCommentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CommunityComment"
    objects: {
      post: Prisma.$CommunityPostPayload<ExtArgs>
      author: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      postId: string
      authorUserId: string
      body: string
      createdAt: Date
    }, ExtArgs["result"]["communityComment"]>
    composites: {}
  }

  type CommunityCommentGetPayload<S extends boolean | null | undefined | CommunityCommentDefaultArgs> = $Result.GetResult<Prisma.$CommunityCommentPayload, S>

  type CommunityCommentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CommunityCommentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CommunityCommentCountAggregateInputType | true
    }

  export interface CommunityCommentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CommunityComment'], meta: { name: 'CommunityComment' } }
    /**
     * Find zero or one CommunityComment that matches the filter.
     * @param {CommunityCommentFindUniqueArgs} args - Arguments to find a CommunityComment
     * @example
     * // Get one CommunityComment
     * const communityComment = await prisma.communityComment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CommunityCommentFindUniqueArgs>(args: SelectSubset<T, CommunityCommentFindUniqueArgs<ExtArgs>>): Prisma__CommunityCommentClient<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CommunityComment that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CommunityCommentFindUniqueOrThrowArgs} args - Arguments to find a CommunityComment
     * @example
     * // Get one CommunityComment
     * const communityComment = await prisma.communityComment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CommunityCommentFindUniqueOrThrowArgs>(args: SelectSubset<T, CommunityCommentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CommunityCommentClient<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CommunityComment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityCommentFindFirstArgs} args - Arguments to find a CommunityComment
     * @example
     * // Get one CommunityComment
     * const communityComment = await prisma.communityComment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CommunityCommentFindFirstArgs>(args?: SelectSubset<T, CommunityCommentFindFirstArgs<ExtArgs>>): Prisma__CommunityCommentClient<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CommunityComment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityCommentFindFirstOrThrowArgs} args - Arguments to find a CommunityComment
     * @example
     * // Get one CommunityComment
     * const communityComment = await prisma.communityComment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CommunityCommentFindFirstOrThrowArgs>(args?: SelectSubset<T, CommunityCommentFindFirstOrThrowArgs<ExtArgs>>): Prisma__CommunityCommentClient<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CommunityComments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityCommentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CommunityComments
     * const communityComments = await prisma.communityComment.findMany()
     * 
     * // Get first 10 CommunityComments
     * const communityComments = await prisma.communityComment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const communityCommentWithIdOnly = await prisma.communityComment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CommunityCommentFindManyArgs>(args?: SelectSubset<T, CommunityCommentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CommunityComment.
     * @param {CommunityCommentCreateArgs} args - Arguments to create a CommunityComment.
     * @example
     * // Create one CommunityComment
     * const CommunityComment = await prisma.communityComment.create({
     *   data: {
     *     // ... data to create a CommunityComment
     *   }
     * })
     * 
     */
    create<T extends CommunityCommentCreateArgs>(args: SelectSubset<T, CommunityCommentCreateArgs<ExtArgs>>): Prisma__CommunityCommentClient<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CommunityComments.
     * @param {CommunityCommentCreateManyArgs} args - Arguments to create many CommunityComments.
     * @example
     * // Create many CommunityComments
     * const communityComment = await prisma.communityComment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CommunityCommentCreateManyArgs>(args?: SelectSubset<T, CommunityCommentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CommunityComments and returns the data saved in the database.
     * @param {CommunityCommentCreateManyAndReturnArgs} args - Arguments to create many CommunityComments.
     * @example
     * // Create many CommunityComments
     * const communityComment = await prisma.communityComment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CommunityComments and only return the `id`
     * const communityCommentWithIdOnly = await prisma.communityComment.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CommunityCommentCreateManyAndReturnArgs>(args?: SelectSubset<T, CommunityCommentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CommunityComment.
     * @param {CommunityCommentDeleteArgs} args - Arguments to delete one CommunityComment.
     * @example
     * // Delete one CommunityComment
     * const CommunityComment = await prisma.communityComment.delete({
     *   where: {
     *     // ... filter to delete one CommunityComment
     *   }
     * })
     * 
     */
    delete<T extends CommunityCommentDeleteArgs>(args: SelectSubset<T, CommunityCommentDeleteArgs<ExtArgs>>): Prisma__CommunityCommentClient<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CommunityComment.
     * @param {CommunityCommentUpdateArgs} args - Arguments to update one CommunityComment.
     * @example
     * // Update one CommunityComment
     * const communityComment = await prisma.communityComment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CommunityCommentUpdateArgs>(args: SelectSubset<T, CommunityCommentUpdateArgs<ExtArgs>>): Prisma__CommunityCommentClient<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CommunityComments.
     * @param {CommunityCommentDeleteManyArgs} args - Arguments to filter CommunityComments to delete.
     * @example
     * // Delete a few CommunityComments
     * const { count } = await prisma.communityComment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CommunityCommentDeleteManyArgs>(args?: SelectSubset<T, CommunityCommentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CommunityComments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityCommentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CommunityComments
     * const communityComment = await prisma.communityComment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CommunityCommentUpdateManyArgs>(args: SelectSubset<T, CommunityCommentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CommunityComment.
     * @param {CommunityCommentUpsertArgs} args - Arguments to update or create a CommunityComment.
     * @example
     * // Update or create a CommunityComment
     * const communityComment = await prisma.communityComment.upsert({
     *   create: {
     *     // ... data to create a CommunityComment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CommunityComment we want to update
     *   }
     * })
     */
    upsert<T extends CommunityCommentUpsertArgs>(args: SelectSubset<T, CommunityCommentUpsertArgs<ExtArgs>>): Prisma__CommunityCommentClient<$Result.GetResult<Prisma.$CommunityCommentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CommunityComments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityCommentCountArgs} args - Arguments to filter CommunityComments to count.
     * @example
     * // Count the number of CommunityComments
     * const count = await prisma.communityComment.count({
     *   where: {
     *     // ... the filter for the CommunityComments we want to count
     *   }
     * })
    **/
    count<T extends CommunityCommentCountArgs>(
      args?: Subset<T, CommunityCommentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CommunityCommentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CommunityComment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityCommentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CommunityCommentAggregateArgs>(args: Subset<T, CommunityCommentAggregateArgs>): Prisma.PrismaPromise<GetCommunityCommentAggregateType<T>>

    /**
     * Group by CommunityComment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CommunityCommentGroupByArgs} args - Group by arguments.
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
      T extends CommunityCommentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CommunityCommentGroupByArgs['orderBy'] }
        : { orderBy?: CommunityCommentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CommunityCommentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommunityCommentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CommunityComment model
   */
  readonly fields: CommunityCommentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CommunityComment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CommunityCommentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    post<T extends CommunityPostDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CommunityPostDefaultArgs<ExtArgs>>): Prisma__CommunityPostClient<$Result.GetResult<Prisma.$CommunityPostPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    author<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the CommunityComment model
   */ 
  interface CommunityCommentFieldRefs {
    readonly id: FieldRef<"CommunityComment", 'String'>
    readonly postId: FieldRef<"CommunityComment", 'String'>
    readonly authorUserId: FieldRef<"CommunityComment", 'String'>
    readonly body: FieldRef<"CommunityComment", 'String'>
    readonly createdAt: FieldRef<"CommunityComment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CommunityComment findUnique
   */
  export type CommunityCommentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * Filter, which CommunityComment to fetch.
     */
    where: CommunityCommentWhereUniqueInput
  }

  /**
   * CommunityComment findUniqueOrThrow
   */
  export type CommunityCommentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * Filter, which CommunityComment to fetch.
     */
    where: CommunityCommentWhereUniqueInput
  }

  /**
   * CommunityComment findFirst
   */
  export type CommunityCommentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * Filter, which CommunityComment to fetch.
     */
    where?: CommunityCommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityComments to fetch.
     */
    orderBy?: CommunityCommentOrderByWithRelationInput | CommunityCommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommunityComments.
     */
    cursor?: CommunityCommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityComments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityComments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommunityComments.
     */
    distinct?: CommunityCommentScalarFieldEnum | CommunityCommentScalarFieldEnum[]
  }

  /**
   * CommunityComment findFirstOrThrow
   */
  export type CommunityCommentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * Filter, which CommunityComment to fetch.
     */
    where?: CommunityCommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityComments to fetch.
     */
    orderBy?: CommunityCommentOrderByWithRelationInput | CommunityCommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CommunityComments.
     */
    cursor?: CommunityCommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityComments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityComments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CommunityComments.
     */
    distinct?: CommunityCommentScalarFieldEnum | CommunityCommentScalarFieldEnum[]
  }

  /**
   * CommunityComment findMany
   */
  export type CommunityCommentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * Filter, which CommunityComments to fetch.
     */
    where?: CommunityCommentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CommunityComments to fetch.
     */
    orderBy?: CommunityCommentOrderByWithRelationInput | CommunityCommentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CommunityComments.
     */
    cursor?: CommunityCommentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CommunityComments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CommunityComments.
     */
    skip?: number
    distinct?: CommunityCommentScalarFieldEnum | CommunityCommentScalarFieldEnum[]
  }

  /**
   * CommunityComment create
   */
  export type CommunityCommentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * The data needed to create a CommunityComment.
     */
    data: XOR<CommunityCommentCreateInput, CommunityCommentUncheckedCreateInput>
  }

  /**
   * CommunityComment createMany
   */
  export type CommunityCommentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CommunityComments.
     */
    data: CommunityCommentCreateManyInput | CommunityCommentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CommunityComment createManyAndReturn
   */
  export type CommunityCommentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CommunityComments.
     */
    data: CommunityCommentCreateManyInput | CommunityCommentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CommunityComment update
   */
  export type CommunityCommentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * The data needed to update a CommunityComment.
     */
    data: XOR<CommunityCommentUpdateInput, CommunityCommentUncheckedUpdateInput>
    /**
     * Choose, which CommunityComment to update.
     */
    where: CommunityCommentWhereUniqueInput
  }

  /**
   * CommunityComment updateMany
   */
  export type CommunityCommentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CommunityComments.
     */
    data: XOR<CommunityCommentUpdateManyMutationInput, CommunityCommentUncheckedUpdateManyInput>
    /**
     * Filter which CommunityComments to update
     */
    where?: CommunityCommentWhereInput
  }

  /**
   * CommunityComment upsert
   */
  export type CommunityCommentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * The filter to search for the CommunityComment to update in case it exists.
     */
    where: CommunityCommentWhereUniqueInput
    /**
     * In case the CommunityComment found by the `where` argument doesn't exist, create a new CommunityComment with this data.
     */
    create: XOR<CommunityCommentCreateInput, CommunityCommentUncheckedCreateInput>
    /**
     * In case the CommunityComment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CommunityCommentUpdateInput, CommunityCommentUncheckedUpdateInput>
  }

  /**
   * CommunityComment delete
   */
  export type CommunityCommentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
    /**
     * Filter which CommunityComment to delete.
     */
    where: CommunityCommentWhereUniqueInput
  }

  /**
   * CommunityComment deleteMany
   */
  export type CommunityCommentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CommunityComments to delete
     */
    where?: CommunityCommentWhereInput
  }

  /**
   * CommunityComment without action
   */
  export type CommunityCommentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CommunityComment
     */
    select?: CommunityCommentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CommunityCommentInclude<ExtArgs> | null
  }


  /**
   * Model ArtistMessage
   */

  export type AggregateArtistMessage = {
    _count: ArtistMessageCountAggregateOutputType | null
    _min: ArtistMessageMinAggregateOutputType | null
    _max: ArtistMessageMaxAggregateOutputType | null
  }

  export type ArtistMessageMinAggregateOutputType = {
    id: string | null
    fandomId: string | null
    artistId: string | null
    title: string | null
    body: string | null
    sentAt: Date | null
  }

  export type ArtistMessageMaxAggregateOutputType = {
    id: string | null
    fandomId: string | null
    artistId: string | null
    title: string | null
    body: string | null
    sentAt: Date | null
  }

  export type ArtistMessageCountAggregateOutputType = {
    id: number
    fandomId: number
    artistId: number
    title: number
    body: number
    sentAt: number
    _all: number
  }


  export type ArtistMessageMinAggregateInputType = {
    id?: true
    fandomId?: true
    artistId?: true
    title?: true
    body?: true
    sentAt?: true
  }

  export type ArtistMessageMaxAggregateInputType = {
    id?: true
    fandomId?: true
    artistId?: true
    title?: true
    body?: true
    sentAt?: true
  }

  export type ArtistMessageCountAggregateInputType = {
    id?: true
    fandomId?: true
    artistId?: true
    title?: true
    body?: true
    sentAt?: true
    _all?: true
  }

  export type ArtistMessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArtistMessage to aggregate.
     */
    where?: ArtistMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArtistMessages to fetch.
     */
    orderBy?: ArtistMessageOrderByWithRelationInput | ArtistMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArtistMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArtistMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArtistMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ArtistMessages
    **/
    _count?: true | ArtistMessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArtistMessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArtistMessageMaxAggregateInputType
  }

  export type GetArtistMessageAggregateType<T extends ArtistMessageAggregateArgs> = {
        [P in keyof T & keyof AggregateArtistMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArtistMessage[P]>
      : GetScalarType<T[P], AggregateArtistMessage[P]>
  }




  export type ArtistMessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistMessageWhereInput
    orderBy?: ArtistMessageOrderByWithAggregationInput | ArtistMessageOrderByWithAggregationInput[]
    by: ArtistMessageScalarFieldEnum[] | ArtistMessageScalarFieldEnum
    having?: ArtistMessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArtistMessageCountAggregateInputType | true
    _min?: ArtistMessageMinAggregateInputType
    _max?: ArtistMessageMaxAggregateInputType
  }

  export type ArtistMessageGroupByOutputType = {
    id: string
    fandomId: string
    artistId: string
    title: string
    body: string
    sentAt: Date
    _count: ArtistMessageCountAggregateOutputType | null
    _min: ArtistMessageMinAggregateOutputType | null
    _max: ArtistMessageMaxAggregateOutputType | null
  }

  type GetArtistMessageGroupByPayload<T extends ArtistMessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArtistMessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArtistMessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArtistMessageGroupByOutputType[P]>
            : GetScalarType<T[P], ArtistMessageGroupByOutputType[P]>
        }
      >
    >


  export type ArtistMessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fandomId?: boolean
    artistId?: boolean
    title?: boolean
    body?: boolean
    sentAt?: boolean
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    artist?: boolean | ArtistDefaultArgs<ExtArgs>
    recipients?: boolean | ArtistMessage$recipientsArgs<ExtArgs>
    _count?: boolean | ArtistMessageCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artistMessage"]>

  export type ArtistMessageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fandomId?: boolean
    artistId?: boolean
    title?: boolean
    body?: boolean
    sentAt?: boolean
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    artist?: boolean | ArtistDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artistMessage"]>

  export type ArtistMessageSelectScalar = {
    id?: boolean
    fandomId?: boolean
    artistId?: boolean
    title?: boolean
    body?: boolean
    sentAt?: boolean
  }

  export type ArtistMessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    artist?: boolean | ArtistDefaultArgs<ExtArgs>
    recipients?: boolean | ArtistMessage$recipientsArgs<ExtArgs>
    _count?: boolean | ArtistMessageCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ArtistMessageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    artist?: boolean | ArtistDefaultArgs<ExtArgs>
  }

  export type $ArtistMessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ArtistMessage"
    objects: {
      fandom: Prisma.$FandomPayload<ExtArgs>
      artist: Prisma.$ArtistPayload<ExtArgs>
      recipients: Prisma.$MessageRecipientPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fandomId: string
      artistId: string
      title: string
      body: string
      sentAt: Date
    }, ExtArgs["result"]["artistMessage"]>
    composites: {}
  }

  type ArtistMessageGetPayload<S extends boolean | null | undefined | ArtistMessageDefaultArgs> = $Result.GetResult<Prisma.$ArtistMessagePayload, S>

  type ArtistMessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ArtistMessageFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ArtistMessageCountAggregateInputType | true
    }

  export interface ArtistMessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ArtistMessage'], meta: { name: 'ArtistMessage' } }
    /**
     * Find zero or one ArtistMessage that matches the filter.
     * @param {ArtistMessageFindUniqueArgs} args - Arguments to find a ArtistMessage
     * @example
     * // Get one ArtistMessage
     * const artistMessage = await prisma.artistMessage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArtistMessageFindUniqueArgs>(args: SelectSubset<T, ArtistMessageFindUniqueArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ArtistMessage that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ArtistMessageFindUniqueOrThrowArgs} args - Arguments to find a ArtistMessage
     * @example
     * // Get one ArtistMessage
     * const artistMessage = await prisma.artistMessage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArtistMessageFindUniqueOrThrowArgs>(args: SelectSubset<T, ArtistMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ArtistMessage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistMessageFindFirstArgs} args - Arguments to find a ArtistMessage
     * @example
     * // Get one ArtistMessage
     * const artistMessage = await prisma.artistMessage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArtistMessageFindFirstArgs>(args?: SelectSubset<T, ArtistMessageFindFirstArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ArtistMessage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistMessageFindFirstOrThrowArgs} args - Arguments to find a ArtistMessage
     * @example
     * // Get one ArtistMessage
     * const artistMessage = await prisma.artistMessage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArtistMessageFindFirstOrThrowArgs>(args?: SelectSubset<T, ArtistMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ArtistMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistMessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ArtistMessages
     * const artistMessages = await prisma.artistMessage.findMany()
     * 
     * // Get first 10 ArtistMessages
     * const artistMessages = await prisma.artistMessage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const artistMessageWithIdOnly = await prisma.artistMessage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArtistMessageFindManyArgs>(args?: SelectSubset<T, ArtistMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ArtistMessage.
     * @param {ArtistMessageCreateArgs} args - Arguments to create a ArtistMessage.
     * @example
     * // Create one ArtistMessage
     * const ArtistMessage = await prisma.artistMessage.create({
     *   data: {
     *     // ... data to create a ArtistMessage
     *   }
     * })
     * 
     */
    create<T extends ArtistMessageCreateArgs>(args: SelectSubset<T, ArtistMessageCreateArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ArtistMessages.
     * @param {ArtistMessageCreateManyArgs} args - Arguments to create many ArtistMessages.
     * @example
     * // Create many ArtistMessages
     * const artistMessage = await prisma.artistMessage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArtistMessageCreateManyArgs>(args?: SelectSubset<T, ArtistMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ArtistMessages and returns the data saved in the database.
     * @param {ArtistMessageCreateManyAndReturnArgs} args - Arguments to create many ArtistMessages.
     * @example
     * // Create many ArtistMessages
     * const artistMessage = await prisma.artistMessage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ArtistMessages and only return the `id`
     * const artistMessageWithIdOnly = await prisma.artistMessage.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArtistMessageCreateManyAndReturnArgs>(args?: SelectSubset<T, ArtistMessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ArtistMessage.
     * @param {ArtistMessageDeleteArgs} args - Arguments to delete one ArtistMessage.
     * @example
     * // Delete one ArtistMessage
     * const ArtistMessage = await prisma.artistMessage.delete({
     *   where: {
     *     // ... filter to delete one ArtistMessage
     *   }
     * })
     * 
     */
    delete<T extends ArtistMessageDeleteArgs>(args: SelectSubset<T, ArtistMessageDeleteArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ArtistMessage.
     * @param {ArtistMessageUpdateArgs} args - Arguments to update one ArtistMessage.
     * @example
     * // Update one ArtistMessage
     * const artistMessage = await prisma.artistMessage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArtistMessageUpdateArgs>(args: SelectSubset<T, ArtistMessageUpdateArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ArtistMessages.
     * @param {ArtistMessageDeleteManyArgs} args - Arguments to filter ArtistMessages to delete.
     * @example
     * // Delete a few ArtistMessages
     * const { count } = await prisma.artistMessage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArtistMessageDeleteManyArgs>(args?: SelectSubset<T, ArtistMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArtistMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistMessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ArtistMessages
     * const artistMessage = await prisma.artistMessage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArtistMessageUpdateManyArgs>(args: SelectSubset<T, ArtistMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ArtistMessage.
     * @param {ArtistMessageUpsertArgs} args - Arguments to update or create a ArtistMessage.
     * @example
     * // Update or create a ArtistMessage
     * const artistMessage = await prisma.artistMessage.upsert({
     *   create: {
     *     // ... data to create a ArtistMessage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ArtistMessage we want to update
     *   }
     * })
     */
    upsert<T extends ArtistMessageUpsertArgs>(args: SelectSubset<T, ArtistMessageUpsertArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ArtistMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistMessageCountArgs} args - Arguments to filter ArtistMessages to count.
     * @example
     * // Count the number of ArtistMessages
     * const count = await prisma.artistMessage.count({
     *   where: {
     *     // ... the filter for the ArtistMessages we want to count
     *   }
     * })
    **/
    count<T extends ArtistMessageCountArgs>(
      args?: Subset<T, ArtistMessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArtistMessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ArtistMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistMessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ArtistMessageAggregateArgs>(args: Subset<T, ArtistMessageAggregateArgs>): Prisma.PrismaPromise<GetArtistMessageAggregateType<T>>

    /**
     * Group by ArtistMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistMessageGroupByArgs} args - Group by arguments.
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
      T extends ArtistMessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArtistMessageGroupByArgs['orderBy'] }
        : { orderBy?: ArtistMessageGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ArtistMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArtistMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ArtistMessage model
   */
  readonly fields: ArtistMessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ArtistMessage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArtistMessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fandom<T extends FandomDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FandomDefaultArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    artist<T extends ArtistDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArtistDefaultArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    recipients<T extends ArtistMessage$recipientsArgs<ExtArgs> = {}>(args?: Subset<T, ArtistMessage$recipientsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the ArtistMessage model
   */ 
  interface ArtistMessageFieldRefs {
    readonly id: FieldRef<"ArtistMessage", 'String'>
    readonly fandomId: FieldRef<"ArtistMessage", 'String'>
    readonly artistId: FieldRef<"ArtistMessage", 'String'>
    readonly title: FieldRef<"ArtistMessage", 'String'>
    readonly body: FieldRef<"ArtistMessage", 'String'>
    readonly sentAt: FieldRef<"ArtistMessage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ArtistMessage findUnique
   */
  export type ArtistMessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArtistMessage to fetch.
     */
    where: ArtistMessageWhereUniqueInput
  }

  /**
   * ArtistMessage findUniqueOrThrow
   */
  export type ArtistMessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArtistMessage to fetch.
     */
    where: ArtistMessageWhereUniqueInput
  }

  /**
   * ArtistMessage findFirst
   */
  export type ArtistMessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArtistMessage to fetch.
     */
    where?: ArtistMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArtistMessages to fetch.
     */
    orderBy?: ArtistMessageOrderByWithRelationInput | ArtistMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArtistMessages.
     */
    cursor?: ArtistMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArtistMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArtistMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArtistMessages.
     */
    distinct?: ArtistMessageScalarFieldEnum | ArtistMessageScalarFieldEnum[]
  }

  /**
   * ArtistMessage findFirstOrThrow
   */
  export type ArtistMessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArtistMessage to fetch.
     */
    where?: ArtistMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArtistMessages to fetch.
     */
    orderBy?: ArtistMessageOrderByWithRelationInput | ArtistMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArtistMessages.
     */
    cursor?: ArtistMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArtistMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArtistMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArtistMessages.
     */
    distinct?: ArtistMessageScalarFieldEnum | ArtistMessageScalarFieldEnum[]
  }

  /**
   * ArtistMessage findMany
   */
  export type ArtistMessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArtistMessages to fetch.
     */
    where?: ArtistMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArtistMessages to fetch.
     */
    orderBy?: ArtistMessageOrderByWithRelationInput | ArtistMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ArtistMessages.
     */
    cursor?: ArtistMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArtistMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArtistMessages.
     */
    skip?: number
    distinct?: ArtistMessageScalarFieldEnum | ArtistMessageScalarFieldEnum[]
  }

  /**
   * ArtistMessage create
   */
  export type ArtistMessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * The data needed to create a ArtistMessage.
     */
    data: XOR<ArtistMessageCreateInput, ArtistMessageUncheckedCreateInput>
  }

  /**
   * ArtistMessage createMany
   */
  export type ArtistMessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ArtistMessages.
     */
    data: ArtistMessageCreateManyInput | ArtistMessageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArtistMessage createManyAndReturn
   */
  export type ArtistMessageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ArtistMessages.
     */
    data: ArtistMessageCreateManyInput | ArtistMessageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ArtistMessage update
   */
  export type ArtistMessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * The data needed to update a ArtistMessage.
     */
    data: XOR<ArtistMessageUpdateInput, ArtistMessageUncheckedUpdateInput>
    /**
     * Choose, which ArtistMessage to update.
     */
    where: ArtistMessageWhereUniqueInput
  }

  /**
   * ArtistMessage updateMany
   */
  export type ArtistMessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ArtistMessages.
     */
    data: XOR<ArtistMessageUpdateManyMutationInput, ArtistMessageUncheckedUpdateManyInput>
    /**
     * Filter which ArtistMessages to update
     */
    where?: ArtistMessageWhereInput
  }

  /**
   * ArtistMessage upsert
   */
  export type ArtistMessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * The filter to search for the ArtistMessage to update in case it exists.
     */
    where: ArtistMessageWhereUniqueInput
    /**
     * In case the ArtistMessage found by the `where` argument doesn't exist, create a new ArtistMessage with this data.
     */
    create: XOR<ArtistMessageCreateInput, ArtistMessageUncheckedCreateInput>
    /**
     * In case the ArtistMessage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArtistMessageUpdateInput, ArtistMessageUncheckedUpdateInput>
  }

  /**
   * ArtistMessage delete
   */
  export type ArtistMessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
    /**
     * Filter which ArtistMessage to delete.
     */
    where: ArtistMessageWhereUniqueInput
  }

  /**
   * ArtistMessage deleteMany
   */
  export type ArtistMessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArtistMessages to delete
     */
    where?: ArtistMessageWhereInput
  }

  /**
   * ArtistMessage.recipients
   */
  export type ArtistMessage$recipientsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    where?: MessageRecipientWhereInput
    orderBy?: MessageRecipientOrderByWithRelationInput | MessageRecipientOrderByWithRelationInput[]
    cursor?: MessageRecipientWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MessageRecipientScalarFieldEnum | MessageRecipientScalarFieldEnum[]
  }

  /**
   * ArtistMessage without action
   */
  export type ArtistMessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistMessage
     */
    select?: ArtistMessageSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistMessageInclude<ExtArgs> | null
  }


  /**
   * Model MembershipPlan
   */

  export type AggregateMembershipPlan = {
    _count: MembershipPlanCountAggregateOutputType | null
    _avg: MembershipPlanAvgAggregateOutputType | null
    _sum: MembershipPlanSumAggregateOutputType | null
    _min: MembershipPlanMinAggregateOutputType | null
    _max: MembershipPlanMaxAggregateOutputType | null
  }

  export type MembershipPlanAvgAggregateOutputType = {
    priceKRW: number | null
  }

  export type MembershipPlanSumAggregateOutputType = {
    priceKRW: number | null
  }

  export type MembershipPlanMinAggregateOutputType = {
    id: string | null
    fandomId: string | null
    name: string | null
    priceKRW: number | null
    billingCycle: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MembershipPlanMaxAggregateOutputType = {
    id: string | null
    fandomId: string | null
    name: string | null
    priceKRW: number | null
    billingCycle: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MembershipPlanCountAggregateOutputType = {
    id: number
    fandomId: number
    name: number
    priceKRW: number
    billingCycle: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MembershipPlanAvgAggregateInputType = {
    priceKRW?: true
  }

  export type MembershipPlanSumAggregateInputType = {
    priceKRW?: true
  }

  export type MembershipPlanMinAggregateInputType = {
    id?: true
    fandomId?: true
    name?: true
    priceKRW?: true
    billingCycle?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MembershipPlanMaxAggregateInputType = {
    id?: true
    fandomId?: true
    name?: true
    priceKRW?: true
    billingCycle?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MembershipPlanCountAggregateInputType = {
    id?: true
    fandomId?: true
    name?: true
    priceKRW?: true
    billingCycle?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MembershipPlanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MembershipPlan to aggregate.
     */
    where?: MembershipPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MembershipPlans to fetch.
     */
    orderBy?: MembershipPlanOrderByWithRelationInput | MembershipPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MembershipPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MembershipPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MembershipPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MembershipPlans
    **/
    _count?: true | MembershipPlanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MembershipPlanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MembershipPlanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MembershipPlanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MembershipPlanMaxAggregateInputType
  }

  export type GetMembershipPlanAggregateType<T extends MembershipPlanAggregateArgs> = {
        [P in keyof T & keyof AggregateMembershipPlan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMembershipPlan[P]>
      : GetScalarType<T[P], AggregateMembershipPlan[P]>
  }




  export type MembershipPlanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MembershipPlanWhereInput
    orderBy?: MembershipPlanOrderByWithAggregationInput | MembershipPlanOrderByWithAggregationInput[]
    by: MembershipPlanScalarFieldEnum[] | MembershipPlanScalarFieldEnum
    having?: MembershipPlanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MembershipPlanCountAggregateInputType | true
    _avg?: MembershipPlanAvgAggregateInputType
    _sum?: MembershipPlanSumAggregateInputType
    _min?: MembershipPlanMinAggregateInputType
    _max?: MembershipPlanMaxAggregateInputType
  }

  export type MembershipPlanGroupByOutputType = {
    id: string
    fandomId: string
    name: string
    priceKRW: number
    billingCycle: string
    createdAt: Date
    updatedAt: Date
    _count: MembershipPlanCountAggregateOutputType | null
    _avg: MembershipPlanAvgAggregateOutputType | null
    _sum: MembershipPlanSumAggregateOutputType | null
    _min: MembershipPlanMinAggregateOutputType | null
    _max: MembershipPlanMaxAggregateOutputType | null
  }

  type GetMembershipPlanGroupByPayload<T extends MembershipPlanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MembershipPlanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MembershipPlanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MembershipPlanGroupByOutputType[P]>
            : GetScalarType<T[P], MembershipPlanGroupByOutputType[P]>
        }
      >
    >


  export type MembershipPlanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fandomId?: boolean
    name?: boolean
    priceKRW?: boolean
    billingCycle?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    subscriptions?: boolean | MembershipPlan$subscriptionsArgs<ExtArgs>
    _count?: boolean | MembershipPlanCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["membershipPlan"]>

  export type MembershipPlanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fandomId?: boolean
    name?: boolean
    priceKRW?: boolean
    billingCycle?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["membershipPlan"]>

  export type MembershipPlanSelectScalar = {
    id?: boolean
    fandomId?: boolean
    name?: boolean
    priceKRW?: boolean
    billingCycle?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MembershipPlanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
    subscriptions?: boolean | MembershipPlan$subscriptionsArgs<ExtArgs>
    _count?: boolean | MembershipPlanCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MembershipPlanIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fandom?: boolean | FandomDefaultArgs<ExtArgs>
  }

  export type $MembershipPlanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MembershipPlan"
    objects: {
      fandom: Prisma.$FandomPayload<ExtArgs>
      subscriptions: Prisma.$SubscriptionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fandomId: string
      name: string
      priceKRW: number
      billingCycle: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["membershipPlan"]>
    composites: {}
  }

  type MembershipPlanGetPayload<S extends boolean | null | undefined | MembershipPlanDefaultArgs> = $Result.GetResult<Prisma.$MembershipPlanPayload, S>

  type MembershipPlanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MembershipPlanFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MembershipPlanCountAggregateInputType | true
    }

  export interface MembershipPlanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MembershipPlan'], meta: { name: 'MembershipPlan' } }
    /**
     * Find zero or one MembershipPlan that matches the filter.
     * @param {MembershipPlanFindUniqueArgs} args - Arguments to find a MembershipPlan
     * @example
     * // Get one MembershipPlan
     * const membershipPlan = await prisma.membershipPlan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MembershipPlanFindUniqueArgs>(args: SelectSubset<T, MembershipPlanFindUniqueArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one MembershipPlan that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MembershipPlanFindUniqueOrThrowArgs} args - Arguments to find a MembershipPlan
     * @example
     * // Get one MembershipPlan
     * const membershipPlan = await prisma.membershipPlan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MembershipPlanFindUniqueOrThrowArgs>(args: SelectSubset<T, MembershipPlanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first MembershipPlan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipPlanFindFirstArgs} args - Arguments to find a MembershipPlan
     * @example
     * // Get one MembershipPlan
     * const membershipPlan = await prisma.membershipPlan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MembershipPlanFindFirstArgs>(args?: SelectSubset<T, MembershipPlanFindFirstArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first MembershipPlan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipPlanFindFirstOrThrowArgs} args - Arguments to find a MembershipPlan
     * @example
     * // Get one MembershipPlan
     * const membershipPlan = await prisma.membershipPlan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MembershipPlanFindFirstOrThrowArgs>(args?: SelectSubset<T, MembershipPlanFindFirstOrThrowArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more MembershipPlans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipPlanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MembershipPlans
     * const membershipPlans = await prisma.membershipPlan.findMany()
     * 
     * // Get first 10 MembershipPlans
     * const membershipPlans = await prisma.membershipPlan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const membershipPlanWithIdOnly = await prisma.membershipPlan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MembershipPlanFindManyArgs>(args?: SelectSubset<T, MembershipPlanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a MembershipPlan.
     * @param {MembershipPlanCreateArgs} args - Arguments to create a MembershipPlan.
     * @example
     * // Create one MembershipPlan
     * const MembershipPlan = await prisma.membershipPlan.create({
     *   data: {
     *     // ... data to create a MembershipPlan
     *   }
     * })
     * 
     */
    create<T extends MembershipPlanCreateArgs>(args: SelectSubset<T, MembershipPlanCreateArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many MembershipPlans.
     * @param {MembershipPlanCreateManyArgs} args - Arguments to create many MembershipPlans.
     * @example
     * // Create many MembershipPlans
     * const membershipPlan = await prisma.membershipPlan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MembershipPlanCreateManyArgs>(args?: SelectSubset<T, MembershipPlanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MembershipPlans and returns the data saved in the database.
     * @param {MembershipPlanCreateManyAndReturnArgs} args - Arguments to create many MembershipPlans.
     * @example
     * // Create many MembershipPlans
     * const membershipPlan = await prisma.membershipPlan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MembershipPlans and only return the `id`
     * const membershipPlanWithIdOnly = await prisma.membershipPlan.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MembershipPlanCreateManyAndReturnArgs>(args?: SelectSubset<T, MembershipPlanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a MembershipPlan.
     * @param {MembershipPlanDeleteArgs} args - Arguments to delete one MembershipPlan.
     * @example
     * // Delete one MembershipPlan
     * const MembershipPlan = await prisma.membershipPlan.delete({
     *   where: {
     *     // ... filter to delete one MembershipPlan
     *   }
     * })
     * 
     */
    delete<T extends MembershipPlanDeleteArgs>(args: SelectSubset<T, MembershipPlanDeleteArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one MembershipPlan.
     * @param {MembershipPlanUpdateArgs} args - Arguments to update one MembershipPlan.
     * @example
     * // Update one MembershipPlan
     * const membershipPlan = await prisma.membershipPlan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MembershipPlanUpdateArgs>(args: SelectSubset<T, MembershipPlanUpdateArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more MembershipPlans.
     * @param {MembershipPlanDeleteManyArgs} args - Arguments to filter MembershipPlans to delete.
     * @example
     * // Delete a few MembershipPlans
     * const { count } = await prisma.membershipPlan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MembershipPlanDeleteManyArgs>(args?: SelectSubset<T, MembershipPlanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MembershipPlans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipPlanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MembershipPlans
     * const membershipPlan = await prisma.membershipPlan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MembershipPlanUpdateManyArgs>(args: SelectSubset<T, MembershipPlanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one MembershipPlan.
     * @param {MembershipPlanUpsertArgs} args - Arguments to update or create a MembershipPlan.
     * @example
     * // Update or create a MembershipPlan
     * const membershipPlan = await prisma.membershipPlan.upsert({
     *   create: {
     *     // ... data to create a MembershipPlan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MembershipPlan we want to update
     *   }
     * })
     */
    upsert<T extends MembershipPlanUpsertArgs>(args: SelectSubset<T, MembershipPlanUpsertArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of MembershipPlans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipPlanCountArgs} args - Arguments to filter MembershipPlans to count.
     * @example
     * // Count the number of MembershipPlans
     * const count = await prisma.membershipPlan.count({
     *   where: {
     *     // ... the filter for the MembershipPlans we want to count
     *   }
     * })
    **/
    count<T extends MembershipPlanCountArgs>(
      args?: Subset<T, MembershipPlanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MembershipPlanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MembershipPlan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipPlanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MembershipPlanAggregateArgs>(args: Subset<T, MembershipPlanAggregateArgs>): Prisma.PrismaPromise<GetMembershipPlanAggregateType<T>>

    /**
     * Group by MembershipPlan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MembershipPlanGroupByArgs} args - Group by arguments.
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
      T extends MembershipPlanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MembershipPlanGroupByArgs['orderBy'] }
        : { orderBy?: MembershipPlanGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MembershipPlanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMembershipPlanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MembershipPlan model
   */
  readonly fields: MembershipPlanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MembershipPlan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MembershipPlanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fandom<T extends FandomDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FandomDefaultArgs<ExtArgs>>): Prisma__FandomClient<$Result.GetResult<Prisma.$FandomPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    subscriptions<T extends MembershipPlan$subscriptionsArgs<ExtArgs> = {}>(args?: Subset<T, MembershipPlan$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the MembershipPlan model
   */ 
  interface MembershipPlanFieldRefs {
    readonly id: FieldRef<"MembershipPlan", 'String'>
    readonly fandomId: FieldRef<"MembershipPlan", 'String'>
    readonly name: FieldRef<"MembershipPlan", 'String'>
    readonly priceKRW: FieldRef<"MembershipPlan", 'Int'>
    readonly billingCycle: FieldRef<"MembershipPlan", 'String'>
    readonly createdAt: FieldRef<"MembershipPlan", 'DateTime'>
    readonly updatedAt: FieldRef<"MembershipPlan", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MembershipPlan findUnique
   */
  export type MembershipPlanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * Filter, which MembershipPlan to fetch.
     */
    where: MembershipPlanWhereUniqueInput
  }

  /**
   * MembershipPlan findUniqueOrThrow
   */
  export type MembershipPlanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * Filter, which MembershipPlan to fetch.
     */
    where: MembershipPlanWhereUniqueInput
  }

  /**
   * MembershipPlan findFirst
   */
  export type MembershipPlanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * Filter, which MembershipPlan to fetch.
     */
    where?: MembershipPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MembershipPlans to fetch.
     */
    orderBy?: MembershipPlanOrderByWithRelationInput | MembershipPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MembershipPlans.
     */
    cursor?: MembershipPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MembershipPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MembershipPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MembershipPlans.
     */
    distinct?: MembershipPlanScalarFieldEnum | MembershipPlanScalarFieldEnum[]
  }

  /**
   * MembershipPlan findFirstOrThrow
   */
  export type MembershipPlanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * Filter, which MembershipPlan to fetch.
     */
    where?: MembershipPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MembershipPlans to fetch.
     */
    orderBy?: MembershipPlanOrderByWithRelationInput | MembershipPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MembershipPlans.
     */
    cursor?: MembershipPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MembershipPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MembershipPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MembershipPlans.
     */
    distinct?: MembershipPlanScalarFieldEnum | MembershipPlanScalarFieldEnum[]
  }

  /**
   * MembershipPlan findMany
   */
  export type MembershipPlanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * Filter, which MembershipPlans to fetch.
     */
    where?: MembershipPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MembershipPlans to fetch.
     */
    orderBy?: MembershipPlanOrderByWithRelationInput | MembershipPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MembershipPlans.
     */
    cursor?: MembershipPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MembershipPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MembershipPlans.
     */
    skip?: number
    distinct?: MembershipPlanScalarFieldEnum | MembershipPlanScalarFieldEnum[]
  }

  /**
   * MembershipPlan create
   */
  export type MembershipPlanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * The data needed to create a MembershipPlan.
     */
    data: XOR<MembershipPlanCreateInput, MembershipPlanUncheckedCreateInput>
  }

  /**
   * MembershipPlan createMany
   */
  export type MembershipPlanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MembershipPlans.
     */
    data: MembershipPlanCreateManyInput | MembershipPlanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MembershipPlan createManyAndReturn
   */
  export type MembershipPlanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many MembershipPlans.
     */
    data: MembershipPlanCreateManyInput | MembershipPlanCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MembershipPlan update
   */
  export type MembershipPlanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * The data needed to update a MembershipPlan.
     */
    data: XOR<MembershipPlanUpdateInput, MembershipPlanUncheckedUpdateInput>
    /**
     * Choose, which MembershipPlan to update.
     */
    where: MembershipPlanWhereUniqueInput
  }

  /**
   * MembershipPlan updateMany
   */
  export type MembershipPlanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MembershipPlans.
     */
    data: XOR<MembershipPlanUpdateManyMutationInput, MembershipPlanUncheckedUpdateManyInput>
    /**
     * Filter which MembershipPlans to update
     */
    where?: MembershipPlanWhereInput
  }

  /**
   * MembershipPlan upsert
   */
  export type MembershipPlanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * The filter to search for the MembershipPlan to update in case it exists.
     */
    where: MembershipPlanWhereUniqueInput
    /**
     * In case the MembershipPlan found by the `where` argument doesn't exist, create a new MembershipPlan with this data.
     */
    create: XOR<MembershipPlanCreateInput, MembershipPlanUncheckedCreateInput>
    /**
     * In case the MembershipPlan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MembershipPlanUpdateInput, MembershipPlanUncheckedUpdateInput>
  }

  /**
   * MembershipPlan delete
   */
  export type MembershipPlanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
    /**
     * Filter which MembershipPlan to delete.
     */
    where: MembershipPlanWhereUniqueInput
  }

  /**
   * MembershipPlan deleteMany
   */
  export type MembershipPlanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MembershipPlans to delete
     */
    where?: MembershipPlanWhereInput
  }

  /**
   * MembershipPlan.subscriptions
   */
  export type MembershipPlan$subscriptionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Subscription
     */
    select?: SubscriptionSelect<ExtArgs> | null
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
   * MembershipPlan without action
   */
  export type MembershipPlanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MembershipPlan
     */
    select?: MembershipPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MembershipPlanInclude<ExtArgs> | null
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
    userId: string | null
    membershipPlanId: string | null
    status: $Enums.SubscriptionStatus | null
    startedAt: Date | null
    endedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubscriptionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    membershipPlanId: string | null
    status: $Enums.SubscriptionStatus | null
    startedAt: Date | null
    endedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SubscriptionCountAggregateOutputType = {
    id: number
    userId: number
    membershipPlanId: number
    status: number
    startedAt: number
    endedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SubscriptionMinAggregateInputType = {
    id?: true
    userId?: true
    membershipPlanId?: true
    status?: true
    startedAt?: true
    endedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubscriptionMaxAggregateInputType = {
    id?: true
    userId?: true
    membershipPlanId?: true
    status?: true
    startedAt?: true
    endedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SubscriptionCountAggregateInputType = {
    id?: true
    userId?: true
    membershipPlanId?: true
    status?: true
    startedAt?: true
    endedAt?: true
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
    userId: string
    membershipPlanId: string
    status: $Enums.SubscriptionStatus
    startedAt: Date
    endedAt: Date | null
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
    userId?: boolean
    membershipPlanId?: boolean
    status?: boolean
    startedAt?: boolean
    endedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    membershipPlan?: boolean | MembershipPlanDefaultArgs<ExtArgs>
    payments?: boolean | Subscription$paymentsArgs<ExtArgs>
    _count?: boolean | SubscriptionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subscription"]>

  export type SubscriptionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    membershipPlanId?: boolean
    status?: boolean
    startedAt?: boolean
    endedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    membershipPlan?: boolean | MembershipPlanDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["subscription"]>

  export type SubscriptionSelectScalar = {
    id?: boolean
    userId?: boolean
    membershipPlanId?: boolean
    status?: boolean
    startedAt?: boolean
    endedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SubscriptionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    membershipPlan?: boolean | MembershipPlanDefaultArgs<ExtArgs>
    payments?: boolean | Subscription$paymentsArgs<ExtArgs>
    _count?: boolean | SubscriptionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SubscriptionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    membershipPlan?: boolean | MembershipPlanDefaultArgs<ExtArgs>
  }

  export type $SubscriptionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Subscription"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      membershipPlan: Prisma.$MembershipPlanPayload<ExtArgs>
      payments: Prisma.$PaymentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      membershipPlanId: string
      status: $Enums.SubscriptionStatus
      startedAt: Date
      endedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["subscription"]>
    composites: {}
  }

  type SubscriptionGetPayload<S extends boolean | null | undefined | SubscriptionDefaultArgs> = $Result.GetResult<Prisma.$SubscriptionPayload, S>

  type SubscriptionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SubscriptionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SubscriptionCountAggregateInputType | true
    }

  export interface SubscriptionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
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
    findUnique<T extends SubscriptionFindUniqueArgs>(args: SelectSubset<T, SubscriptionFindUniqueArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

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
    findUniqueOrThrow<T extends SubscriptionFindUniqueOrThrowArgs>(args: SelectSubset<T, SubscriptionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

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
    findFirst<T extends SubscriptionFindFirstArgs>(args?: SelectSubset<T, SubscriptionFindFirstArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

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
    findFirstOrThrow<T extends SubscriptionFindFirstOrThrowArgs>(args?: SelectSubset<T, SubscriptionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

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
    findMany<T extends SubscriptionFindManyArgs>(args?: SelectSubset<T, SubscriptionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findMany">>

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
    create<T extends SubscriptionCreateArgs>(args: SelectSubset<T, SubscriptionCreateArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "create">, never, ExtArgs>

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
    createManyAndReturn<T extends SubscriptionCreateManyAndReturnArgs>(args?: SelectSubset<T, SubscriptionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "createManyAndReturn">>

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
    delete<T extends SubscriptionDeleteArgs>(args: SelectSubset<T, SubscriptionDeleteArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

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
    update<T extends SubscriptionUpdateArgs>(args: SelectSubset<T, SubscriptionUpdateArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "update">, never, ExtArgs>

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
    upsert<T extends SubscriptionUpsertArgs>(args: SelectSubset<T, SubscriptionUpsertArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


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
  export interface Prisma__SubscriptionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    membershipPlan<T extends MembershipPlanDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MembershipPlanDefaultArgs<ExtArgs>>): Prisma__MembershipPlanClient<$Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    payments<T extends Subscription$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, Subscription$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany"> | Null>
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
    readonly userId: FieldRef<"Subscription", 'String'>
    readonly membershipPlanId: FieldRef<"Subscription", 'String'>
    readonly status: FieldRef<"Subscription", 'SubscriptionStatus'>
    readonly startedAt: FieldRef<"Subscription", 'DateTime'>
    readonly endedAt: FieldRef<"Subscription", 'DateTime'>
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
  }

  /**
   * Subscription.payments
   */
  export type Subscription$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    where?: PaymentWhereInput
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    cursor?: PaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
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
     * Choose, which related nodes to fetch as well
     */
    include?: SubscriptionInclude<ExtArgs> | null
  }


  /**
   * Model Payment
   */

  export type AggregatePayment = {
    _count: PaymentCountAggregateOutputType | null
    _avg: PaymentAvgAggregateOutputType | null
    _sum: PaymentSumAggregateOutputType | null
    _min: PaymentMinAggregateOutputType | null
    _max: PaymentMaxAggregateOutputType | null
  }

  export type PaymentAvgAggregateOutputType = {
    amountKRW: number | null
  }

  export type PaymentSumAggregateOutputType = {
    amountKRW: number | null
  }

  export type PaymentMinAggregateOutputType = {
    id: string | null
    userId: string | null
    subscriptionId: string | null
    amountKRW: number | null
    provider: string | null
    status: $Enums.PaymentStatus | null
    paidAt: Date | null
    createdAt: Date | null
  }

  export type PaymentMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    subscriptionId: string | null
    amountKRW: number | null
    provider: string | null
    status: $Enums.PaymentStatus | null
    paidAt: Date | null
    createdAt: Date | null
  }

  export type PaymentCountAggregateOutputType = {
    id: number
    userId: number
    subscriptionId: number
    amountKRW: number
    provider: number
    status: number
    paidAt: number
    createdAt: number
    _all: number
  }


  export type PaymentAvgAggregateInputType = {
    amountKRW?: true
  }

  export type PaymentSumAggregateInputType = {
    amountKRW?: true
  }

  export type PaymentMinAggregateInputType = {
    id?: true
    userId?: true
    subscriptionId?: true
    amountKRW?: true
    provider?: true
    status?: true
    paidAt?: true
    createdAt?: true
  }

  export type PaymentMaxAggregateInputType = {
    id?: true
    userId?: true
    subscriptionId?: true
    amountKRW?: true
    provider?: true
    status?: true
    paidAt?: true
    createdAt?: true
  }

  export type PaymentCountAggregateInputType = {
    id?: true
    userId?: true
    subscriptionId?: true
    amountKRW?: true
    provider?: true
    status?: true
    paidAt?: true
    createdAt?: true
    _all?: true
  }

  export type PaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Payment to aggregate.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Payments
    **/
    _count?: true | PaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentMaxAggregateInputType
  }

  export type GetPaymentAggregateType<T extends PaymentAggregateArgs> = {
        [P in keyof T & keyof AggregatePayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayment[P]>
      : GetScalarType<T[P], AggregatePayment[P]>
  }




  export type PaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentWhereInput
    orderBy?: PaymentOrderByWithAggregationInput | PaymentOrderByWithAggregationInput[]
    by: PaymentScalarFieldEnum[] | PaymentScalarFieldEnum
    having?: PaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentCountAggregateInputType | true
    _avg?: PaymentAvgAggregateInputType
    _sum?: PaymentSumAggregateInputType
    _min?: PaymentMinAggregateInputType
    _max?: PaymentMaxAggregateInputType
  }

  export type PaymentGroupByOutputType = {
    id: string
    userId: string
    subscriptionId: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt: Date | null
    createdAt: Date
    _count: PaymentCountAggregateOutputType | null
    _avg: PaymentAvgAggregateOutputType | null
    _sum: PaymentSumAggregateOutputType | null
    _min: PaymentMinAggregateOutputType | null
    _max: PaymentMaxAggregateOutputType | null
  }

  type GetPaymentGroupByPayload<T extends PaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentGroupByOutputType[P]>
        }
      >
    >


  export type PaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    subscriptionId?: boolean
    amountKRW?: boolean
    provider?: boolean
    status?: boolean
    paidAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    subscriptionId?: boolean
    amountKRW?: boolean
    provider?: boolean
    status?: boolean
    paidAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectScalar = {
    id?: boolean
    userId?: boolean
    subscriptionId?: boolean
    amountKRW?: boolean
    provider?: boolean
    status?: boolean
    paidAt?: boolean
    createdAt?: boolean
  }

  export type PaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }
  export type PaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    subscription?: boolean | SubscriptionDefaultArgs<ExtArgs>
  }

  export type $PaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Payment"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      subscription: Prisma.$SubscriptionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      subscriptionId: string
      amountKRW: number
      provider: string
      status: $Enums.PaymentStatus
      paidAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["payment"]>
    composites: {}
  }

  type PaymentGetPayload<S extends boolean | null | undefined | PaymentDefaultArgs> = $Result.GetResult<Prisma.$PaymentPayload, S>

  type PaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PaymentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PaymentCountAggregateInputType | true
    }

  export interface PaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Payment'], meta: { name: 'Payment' } }
    /**
     * Find zero or one Payment that matches the filter.
     * @param {PaymentFindUniqueArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentFindUniqueArgs>(args: SelectSubset<T, PaymentFindUniqueArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Payment that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PaymentFindUniqueOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Payment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentFindFirstArgs>(args?: SelectSubset<T, PaymentFindFirstArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Payment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Payments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Payments
     * const payments = await prisma.payment.findMany()
     * 
     * // Get first 10 Payments
     * const payments = await prisma.payment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentWithIdOnly = await prisma.payment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentFindManyArgs>(args?: SelectSubset<T, PaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Payment.
     * @param {PaymentCreateArgs} args - Arguments to create a Payment.
     * @example
     * // Create one Payment
     * const Payment = await prisma.payment.create({
     *   data: {
     *     // ... data to create a Payment
     *   }
     * })
     * 
     */
    create<T extends PaymentCreateArgs>(args: SelectSubset<T, PaymentCreateArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Payments.
     * @param {PaymentCreateManyArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentCreateManyArgs>(args?: SelectSubset<T, PaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Payments and returns the data saved in the database.
     * @param {PaymentCreateManyAndReturnArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Payments and only return the `id`
     * const paymentWithIdOnly = await prisma.payment.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Payment.
     * @param {PaymentDeleteArgs} args - Arguments to delete one Payment.
     * @example
     * // Delete one Payment
     * const Payment = await prisma.payment.delete({
     *   where: {
     *     // ... filter to delete one Payment
     *   }
     * })
     * 
     */
    delete<T extends PaymentDeleteArgs>(args: SelectSubset<T, PaymentDeleteArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Payment.
     * @param {PaymentUpdateArgs} args - Arguments to update one Payment.
     * @example
     * // Update one Payment
     * const payment = await prisma.payment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentUpdateArgs>(args: SelectSubset<T, PaymentUpdateArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Payments.
     * @param {PaymentDeleteManyArgs} args - Arguments to filter Payments to delete.
     * @example
     * // Delete a few Payments
     * const { count } = await prisma.payment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentDeleteManyArgs>(args?: SelectSubset<T, PaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Payments
     * const payment = await prisma.payment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentUpdateManyArgs>(args: SelectSubset<T, PaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Payment.
     * @param {PaymentUpsertArgs} args - Arguments to update or create a Payment.
     * @example
     * // Update or create a Payment
     * const payment = await prisma.payment.upsert({
     *   create: {
     *     // ... data to create a Payment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Payment we want to update
     *   }
     * })
     */
    upsert<T extends PaymentUpsertArgs>(args: SelectSubset<T, PaymentUpsertArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentCountArgs} args - Arguments to filter Payments to count.
     * @example
     * // Count the number of Payments
     * const count = await prisma.payment.count({
     *   where: {
     *     // ... the filter for the Payments we want to count
     *   }
     * })
    **/
    count<T extends PaymentCountArgs>(
      args?: Subset<T, PaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PaymentAggregateArgs>(args: Subset<T, PaymentAggregateArgs>): Prisma.PrismaPromise<GetPaymentAggregateType<T>>

    /**
     * Group by Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGroupByArgs} args - Group by arguments.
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
      T extends PaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentGroupByArgs['orderBy'] }
        : { orderBy?: PaymentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Payment model
   */
  readonly fields: PaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Payment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    subscription<T extends SubscriptionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SubscriptionDefaultArgs<ExtArgs>>): Prisma__SubscriptionClient<$Result.GetResult<Prisma.$SubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the Payment model
   */ 
  interface PaymentFieldRefs {
    readonly id: FieldRef<"Payment", 'String'>
    readonly userId: FieldRef<"Payment", 'String'>
    readonly subscriptionId: FieldRef<"Payment", 'String'>
    readonly amountKRW: FieldRef<"Payment", 'Int'>
    readonly provider: FieldRef<"Payment", 'String'>
    readonly status: FieldRef<"Payment", 'PaymentStatus'>
    readonly paidAt: FieldRef<"Payment", 'DateTime'>
    readonly createdAt: FieldRef<"Payment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Payment findUnique
   */
  export type PaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment findUniqueOrThrow
   */
  export type PaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment findFirst
   */
  export type PaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment findFirstOrThrow
   */
  export type PaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment findMany
   */
  export type PaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payments to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment create
   */
  export type PaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a Payment.
     */
    data: XOR<PaymentCreateInput, PaymentUncheckedCreateInput>
  }

  /**
   * Payment createMany
   */
  export type PaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Payments.
     */
    data: PaymentCreateManyInput | PaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Payment createManyAndReturn
   */
  export type PaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Payments.
     */
    data: PaymentCreateManyInput | PaymentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Payment update
   */
  export type PaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a Payment.
     */
    data: XOR<PaymentUpdateInput, PaymentUncheckedUpdateInput>
    /**
     * Choose, which Payment to update.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment updateMany
   */
  export type PaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Payments.
     */
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyInput>
    /**
     * Filter which Payments to update
     */
    where?: PaymentWhereInput
  }

  /**
   * Payment upsert
   */
  export type PaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the Payment to update in case it exists.
     */
    where: PaymentWhereUniqueInput
    /**
     * In case the Payment found by the `where` argument doesn't exist, create a new Payment with this data.
     */
    create: XOR<PaymentCreateInput, PaymentUncheckedCreateInput>
    /**
     * In case the Payment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentUpdateInput, PaymentUncheckedUpdateInput>
  }

  /**
   * Payment delete
   */
  export type PaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter which Payment to delete.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment deleteMany
   */
  export type PaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Payments to delete
     */
    where?: PaymentWhereInput
  }

  /**
   * Payment without action
   */
  export type PaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
  }


  /**
   * Model Report
   */

  export type AggregateReport = {
    _count: ReportCountAggregateOutputType | null
    _min: ReportMinAggregateOutputType | null
    _max: ReportMaxAggregateOutputType | null
  }

  export type ReportMinAggregateOutputType = {
    id: string | null
    reporterUserId: string | null
    targetType: $Enums.ReportTargetType | null
    targetId: string | null
    reason: string | null
    status: $Enums.ReportStatus | null
    createdAt: Date | null
  }

  export type ReportMaxAggregateOutputType = {
    id: string | null
    reporterUserId: string | null
    targetType: $Enums.ReportTargetType | null
    targetId: string | null
    reason: string | null
    status: $Enums.ReportStatus | null
    createdAt: Date | null
  }

  export type ReportCountAggregateOutputType = {
    id: number
    reporterUserId: number
    targetType: number
    targetId: number
    reason: number
    status: number
    createdAt: number
    _all: number
  }


  export type ReportMinAggregateInputType = {
    id?: true
    reporterUserId?: true
    targetType?: true
    targetId?: true
    reason?: true
    status?: true
    createdAt?: true
  }

  export type ReportMaxAggregateInputType = {
    id?: true
    reporterUserId?: true
    targetType?: true
    targetId?: true
    reason?: true
    status?: true
    createdAt?: true
  }

  export type ReportCountAggregateInputType = {
    id?: true
    reporterUserId?: true
    targetType?: true
    targetId?: true
    reason?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type ReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Report to aggregate.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Reports
    **/
    _count?: true | ReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReportMaxAggregateInputType
  }

  export type GetReportAggregateType<T extends ReportAggregateArgs> = {
        [P in keyof T & keyof AggregateReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReport[P]>
      : GetScalarType<T[P], AggregateReport[P]>
  }




  export type ReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReportWhereInput
    orderBy?: ReportOrderByWithAggregationInput | ReportOrderByWithAggregationInput[]
    by: ReportScalarFieldEnum[] | ReportScalarFieldEnum
    having?: ReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReportCountAggregateInputType | true
    _min?: ReportMinAggregateInputType
    _max?: ReportMaxAggregateInputType
  }

  export type ReportGroupByOutputType = {
    id: string
    reporterUserId: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status: $Enums.ReportStatus
    createdAt: Date
    _count: ReportCountAggregateOutputType | null
    _min: ReportMinAggregateOutputType | null
    _max: ReportMaxAggregateOutputType | null
  }

  type GetReportGroupByPayload<T extends ReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReportGroupByOutputType[P]>
            : GetScalarType<T[P], ReportGroupByOutputType[P]>
        }
      >
    >


  export type ReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reporterUserId?: boolean
    targetType?: boolean
    targetId?: boolean
    reason?: boolean
    status?: boolean
    createdAt?: boolean
    reporter?: boolean | UserDefaultArgs<ExtArgs>
    actions?: boolean | Report$actionsArgs<ExtArgs>
    _count?: boolean | ReportCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["report"]>

  export type ReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reporterUserId?: boolean
    targetType?: boolean
    targetId?: boolean
    reason?: boolean
    status?: boolean
    createdAt?: boolean
    reporter?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["report"]>

  export type ReportSelectScalar = {
    id?: boolean
    reporterUserId?: boolean
    targetType?: boolean
    targetId?: boolean
    reason?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type ReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reporter?: boolean | UserDefaultArgs<ExtArgs>
    actions?: boolean | Report$actionsArgs<ExtArgs>
    _count?: boolean | ReportCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    reporter?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Report"
    objects: {
      reporter: Prisma.$UserPayload<ExtArgs>
      actions: Prisma.$ModerationActionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      reporterUserId: string
      targetType: $Enums.ReportTargetType
      targetId: string
      reason: string
      status: $Enums.ReportStatus
      createdAt: Date
    }, ExtArgs["result"]["report"]>
    composites: {}
  }

  type ReportGetPayload<S extends boolean | null | undefined | ReportDefaultArgs> = $Result.GetResult<Prisma.$ReportPayload, S>

  type ReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ReportFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ReportCountAggregateInputType | true
    }

  export interface ReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Report'], meta: { name: 'Report' } }
    /**
     * Find zero or one Report that matches the filter.
     * @param {ReportFindUniqueArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReportFindUniqueArgs>(args: SelectSubset<T, ReportFindUniqueArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Report that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ReportFindUniqueOrThrowArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReportFindUniqueOrThrowArgs>(args: SelectSubset<T, ReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Report that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindFirstArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReportFindFirstArgs>(args?: SelectSubset<T, ReportFindFirstArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Report that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindFirstOrThrowArgs} args - Arguments to find a Report
     * @example
     * // Get one Report
     * const report = await prisma.report.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReportFindFirstOrThrowArgs>(args?: SelectSubset<T, ReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Reports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Reports
     * const reports = await prisma.report.findMany()
     * 
     * // Get first 10 Reports
     * const reports = await prisma.report.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const reportWithIdOnly = await prisma.report.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReportFindManyArgs>(args?: SelectSubset<T, ReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Report.
     * @param {ReportCreateArgs} args - Arguments to create a Report.
     * @example
     * // Create one Report
     * const Report = await prisma.report.create({
     *   data: {
     *     // ... data to create a Report
     *   }
     * })
     * 
     */
    create<T extends ReportCreateArgs>(args: SelectSubset<T, ReportCreateArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Reports.
     * @param {ReportCreateManyArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const report = await prisma.report.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReportCreateManyArgs>(args?: SelectSubset<T, ReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Reports and returns the data saved in the database.
     * @param {ReportCreateManyAndReturnArgs} args - Arguments to create many Reports.
     * @example
     * // Create many Reports
     * const report = await prisma.report.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Reports and only return the `id`
     * const reportWithIdOnly = await prisma.report.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReportCreateManyAndReturnArgs>(args?: SelectSubset<T, ReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Report.
     * @param {ReportDeleteArgs} args - Arguments to delete one Report.
     * @example
     * // Delete one Report
     * const Report = await prisma.report.delete({
     *   where: {
     *     // ... filter to delete one Report
     *   }
     * })
     * 
     */
    delete<T extends ReportDeleteArgs>(args: SelectSubset<T, ReportDeleteArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Report.
     * @param {ReportUpdateArgs} args - Arguments to update one Report.
     * @example
     * // Update one Report
     * const report = await prisma.report.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReportUpdateArgs>(args: SelectSubset<T, ReportUpdateArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Reports.
     * @param {ReportDeleteManyArgs} args - Arguments to filter Reports to delete.
     * @example
     * // Delete a few Reports
     * const { count } = await prisma.report.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReportDeleteManyArgs>(args?: SelectSubset<T, ReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Reports
     * const report = await prisma.report.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReportUpdateManyArgs>(args: SelectSubset<T, ReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Report.
     * @param {ReportUpsertArgs} args - Arguments to update or create a Report.
     * @example
     * // Update or create a Report
     * const report = await prisma.report.upsert({
     *   create: {
     *     // ... data to create a Report
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Report we want to update
     *   }
     * })
     */
    upsert<T extends ReportUpsertArgs>(args: SelectSubset<T, ReportUpsertArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Reports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportCountArgs} args - Arguments to filter Reports to count.
     * @example
     * // Count the number of Reports
     * const count = await prisma.report.count({
     *   where: {
     *     // ... the filter for the Reports we want to count
     *   }
     * })
    **/
    count<T extends ReportCountArgs>(
      args?: Subset<T, ReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Report.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReportAggregateArgs>(args: Subset<T, ReportAggregateArgs>): Prisma.PrismaPromise<GetReportAggregateType<T>>

    /**
     * Group by Report.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReportGroupByArgs} args - Group by arguments.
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
      T extends ReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReportGroupByArgs['orderBy'] }
        : { orderBy?: ReportGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Report model
   */
  readonly fields: ReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Report.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    reporter<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    actions<T extends Report$actionsArgs<ExtArgs> = {}>(args?: Subset<T, Report$actionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findMany"> | Null>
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
   * Fields of the Report model
   */ 
  interface ReportFieldRefs {
    readonly id: FieldRef<"Report", 'String'>
    readonly reporterUserId: FieldRef<"Report", 'String'>
    readonly targetType: FieldRef<"Report", 'ReportTargetType'>
    readonly targetId: FieldRef<"Report", 'String'>
    readonly reason: FieldRef<"Report", 'String'>
    readonly status: FieldRef<"Report", 'ReportStatus'>
    readonly createdAt: FieldRef<"Report", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Report findUnique
   */
  export type ReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report findUniqueOrThrow
   */
  export type ReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report findFirst
   */
  export type ReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report findFirstOrThrow
   */
  export type ReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Report to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Reports.
     */
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report findMany
   */
  export type ReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter, which Reports to fetch.
     */
    where?: ReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Reports to fetch.
     */
    orderBy?: ReportOrderByWithRelationInput | ReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Reports.
     */
    cursor?: ReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Reports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Reports.
     */
    skip?: number
    distinct?: ReportScalarFieldEnum | ReportScalarFieldEnum[]
  }

  /**
   * Report create
   */
  export type ReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The data needed to create a Report.
     */
    data: XOR<ReportCreateInput, ReportUncheckedCreateInput>
  }

  /**
   * Report createMany
   */
  export type ReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Reports.
     */
    data: ReportCreateManyInput | ReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Report createManyAndReturn
   */
  export type ReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Reports.
     */
    data: ReportCreateManyInput | ReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Report update
   */
  export type ReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The data needed to update a Report.
     */
    data: XOR<ReportUpdateInput, ReportUncheckedUpdateInput>
    /**
     * Choose, which Report to update.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report updateMany
   */
  export type ReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Reports.
     */
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyInput>
    /**
     * Filter which Reports to update
     */
    where?: ReportWhereInput
  }

  /**
   * Report upsert
   */
  export type ReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * The filter to search for the Report to update in case it exists.
     */
    where: ReportWhereUniqueInput
    /**
     * In case the Report found by the `where` argument doesn't exist, create a new Report with this data.
     */
    create: XOR<ReportCreateInput, ReportUncheckedCreateInput>
    /**
     * In case the Report was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReportUpdateInput, ReportUncheckedUpdateInput>
  }

  /**
   * Report delete
   */
  export type ReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
    /**
     * Filter which Report to delete.
     */
    where: ReportWhereUniqueInput
  }

  /**
   * Report deleteMany
   */
  export type ReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Reports to delete
     */
    where?: ReportWhereInput
  }

  /**
   * Report.actions
   */
  export type Report$actionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    where?: ModerationActionWhereInput
    orderBy?: ModerationActionOrderByWithRelationInput | ModerationActionOrderByWithRelationInput[]
    cursor?: ModerationActionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ModerationActionScalarFieldEnum | ModerationActionScalarFieldEnum[]
  }

  /**
   * Report without action
   */
  export type ReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Report
     */
    select?: ReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ReportInclude<ExtArgs> | null
  }


  /**
   * Model ModerationAction
   */

  export type AggregateModerationAction = {
    _count: ModerationActionCountAggregateOutputType | null
    _min: ModerationActionMinAggregateOutputType | null
    _max: ModerationActionMaxAggregateOutputType | null
  }

  export type ModerationActionMinAggregateOutputType = {
    id: string | null
    reportId: string | null
    adminUserId: string | null
    actionType: $Enums.ModerationActionType | null
    note: string | null
    createdAt: Date | null
  }

  export type ModerationActionMaxAggregateOutputType = {
    id: string | null
    reportId: string | null
    adminUserId: string | null
    actionType: $Enums.ModerationActionType | null
    note: string | null
    createdAt: Date | null
  }

  export type ModerationActionCountAggregateOutputType = {
    id: number
    reportId: number
    adminUserId: number
    actionType: number
    note: number
    createdAt: number
    _all: number
  }


  export type ModerationActionMinAggregateInputType = {
    id?: true
    reportId?: true
    adminUserId?: true
    actionType?: true
    note?: true
    createdAt?: true
  }

  export type ModerationActionMaxAggregateInputType = {
    id?: true
    reportId?: true
    adminUserId?: true
    actionType?: true
    note?: true
    createdAt?: true
  }

  export type ModerationActionCountAggregateInputType = {
    id?: true
    reportId?: true
    adminUserId?: true
    actionType?: true
    note?: true
    createdAt?: true
    _all?: true
  }

  export type ModerationActionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ModerationAction to aggregate.
     */
    where?: ModerationActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ModerationActions to fetch.
     */
    orderBy?: ModerationActionOrderByWithRelationInput | ModerationActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ModerationActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ModerationActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ModerationActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ModerationActions
    **/
    _count?: true | ModerationActionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ModerationActionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ModerationActionMaxAggregateInputType
  }

  export type GetModerationActionAggregateType<T extends ModerationActionAggregateArgs> = {
        [P in keyof T & keyof AggregateModerationAction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateModerationAction[P]>
      : GetScalarType<T[P], AggregateModerationAction[P]>
  }




  export type ModerationActionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ModerationActionWhereInput
    orderBy?: ModerationActionOrderByWithAggregationInput | ModerationActionOrderByWithAggregationInput[]
    by: ModerationActionScalarFieldEnum[] | ModerationActionScalarFieldEnum
    having?: ModerationActionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ModerationActionCountAggregateInputType | true
    _min?: ModerationActionMinAggregateInputType
    _max?: ModerationActionMaxAggregateInputType
  }

  export type ModerationActionGroupByOutputType = {
    id: string
    reportId: string
    adminUserId: string
    actionType: $Enums.ModerationActionType
    note: string | null
    createdAt: Date
    _count: ModerationActionCountAggregateOutputType | null
    _min: ModerationActionMinAggregateOutputType | null
    _max: ModerationActionMaxAggregateOutputType | null
  }

  type GetModerationActionGroupByPayload<T extends ModerationActionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ModerationActionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ModerationActionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ModerationActionGroupByOutputType[P]>
            : GetScalarType<T[P], ModerationActionGroupByOutputType[P]>
        }
      >
    >


  export type ModerationActionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reportId?: boolean
    adminUserId?: boolean
    actionType?: boolean
    note?: boolean
    createdAt?: boolean
    report?: boolean | ReportDefaultArgs<ExtArgs>
    adminUser?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["moderationAction"]>

  export type ModerationActionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reportId?: boolean
    adminUserId?: boolean
    actionType?: boolean
    note?: boolean
    createdAt?: boolean
    report?: boolean | ReportDefaultArgs<ExtArgs>
    adminUser?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["moderationAction"]>

  export type ModerationActionSelectScalar = {
    id?: boolean
    reportId?: boolean
    adminUserId?: boolean
    actionType?: boolean
    note?: boolean
    createdAt?: boolean
  }

  export type ModerationActionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportDefaultArgs<ExtArgs>
    adminUser?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ModerationActionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    report?: boolean | ReportDefaultArgs<ExtArgs>
    adminUser?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ModerationActionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ModerationAction"
    objects: {
      report: Prisma.$ReportPayload<ExtArgs>
      adminUser: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      reportId: string
      adminUserId: string
      actionType: $Enums.ModerationActionType
      note: string | null
      createdAt: Date
    }, ExtArgs["result"]["moderationAction"]>
    composites: {}
  }

  type ModerationActionGetPayload<S extends boolean | null | undefined | ModerationActionDefaultArgs> = $Result.GetResult<Prisma.$ModerationActionPayload, S>

  type ModerationActionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ModerationActionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ModerationActionCountAggregateInputType | true
    }

  export interface ModerationActionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ModerationAction'], meta: { name: 'ModerationAction' } }
    /**
     * Find zero or one ModerationAction that matches the filter.
     * @param {ModerationActionFindUniqueArgs} args - Arguments to find a ModerationAction
     * @example
     * // Get one ModerationAction
     * const moderationAction = await prisma.moderationAction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ModerationActionFindUniqueArgs>(args: SelectSubset<T, ModerationActionFindUniqueArgs<ExtArgs>>): Prisma__ModerationActionClient<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ModerationAction that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ModerationActionFindUniqueOrThrowArgs} args - Arguments to find a ModerationAction
     * @example
     * // Get one ModerationAction
     * const moderationAction = await prisma.moderationAction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ModerationActionFindUniqueOrThrowArgs>(args: SelectSubset<T, ModerationActionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ModerationActionClient<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ModerationAction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModerationActionFindFirstArgs} args - Arguments to find a ModerationAction
     * @example
     * // Get one ModerationAction
     * const moderationAction = await prisma.moderationAction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ModerationActionFindFirstArgs>(args?: SelectSubset<T, ModerationActionFindFirstArgs<ExtArgs>>): Prisma__ModerationActionClient<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ModerationAction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModerationActionFindFirstOrThrowArgs} args - Arguments to find a ModerationAction
     * @example
     * // Get one ModerationAction
     * const moderationAction = await prisma.moderationAction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ModerationActionFindFirstOrThrowArgs>(args?: SelectSubset<T, ModerationActionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ModerationActionClient<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ModerationActions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModerationActionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ModerationActions
     * const moderationActions = await prisma.moderationAction.findMany()
     * 
     * // Get first 10 ModerationActions
     * const moderationActions = await prisma.moderationAction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const moderationActionWithIdOnly = await prisma.moderationAction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ModerationActionFindManyArgs>(args?: SelectSubset<T, ModerationActionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ModerationAction.
     * @param {ModerationActionCreateArgs} args - Arguments to create a ModerationAction.
     * @example
     * // Create one ModerationAction
     * const ModerationAction = await prisma.moderationAction.create({
     *   data: {
     *     // ... data to create a ModerationAction
     *   }
     * })
     * 
     */
    create<T extends ModerationActionCreateArgs>(args: SelectSubset<T, ModerationActionCreateArgs<ExtArgs>>): Prisma__ModerationActionClient<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ModerationActions.
     * @param {ModerationActionCreateManyArgs} args - Arguments to create many ModerationActions.
     * @example
     * // Create many ModerationActions
     * const moderationAction = await prisma.moderationAction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ModerationActionCreateManyArgs>(args?: SelectSubset<T, ModerationActionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ModerationActions and returns the data saved in the database.
     * @param {ModerationActionCreateManyAndReturnArgs} args - Arguments to create many ModerationActions.
     * @example
     * // Create many ModerationActions
     * const moderationAction = await prisma.moderationAction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ModerationActions and only return the `id`
     * const moderationActionWithIdOnly = await prisma.moderationAction.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ModerationActionCreateManyAndReturnArgs>(args?: SelectSubset<T, ModerationActionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ModerationAction.
     * @param {ModerationActionDeleteArgs} args - Arguments to delete one ModerationAction.
     * @example
     * // Delete one ModerationAction
     * const ModerationAction = await prisma.moderationAction.delete({
     *   where: {
     *     // ... filter to delete one ModerationAction
     *   }
     * })
     * 
     */
    delete<T extends ModerationActionDeleteArgs>(args: SelectSubset<T, ModerationActionDeleteArgs<ExtArgs>>): Prisma__ModerationActionClient<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ModerationAction.
     * @param {ModerationActionUpdateArgs} args - Arguments to update one ModerationAction.
     * @example
     * // Update one ModerationAction
     * const moderationAction = await prisma.moderationAction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ModerationActionUpdateArgs>(args: SelectSubset<T, ModerationActionUpdateArgs<ExtArgs>>): Prisma__ModerationActionClient<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ModerationActions.
     * @param {ModerationActionDeleteManyArgs} args - Arguments to filter ModerationActions to delete.
     * @example
     * // Delete a few ModerationActions
     * const { count } = await prisma.moderationAction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ModerationActionDeleteManyArgs>(args?: SelectSubset<T, ModerationActionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ModerationActions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModerationActionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ModerationActions
     * const moderationAction = await prisma.moderationAction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ModerationActionUpdateManyArgs>(args: SelectSubset<T, ModerationActionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ModerationAction.
     * @param {ModerationActionUpsertArgs} args - Arguments to update or create a ModerationAction.
     * @example
     * // Update or create a ModerationAction
     * const moderationAction = await prisma.moderationAction.upsert({
     *   create: {
     *     // ... data to create a ModerationAction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ModerationAction we want to update
     *   }
     * })
     */
    upsert<T extends ModerationActionUpsertArgs>(args: SelectSubset<T, ModerationActionUpsertArgs<ExtArgs>>): Prisma__ModerationActionClient<$Result.GetResult<Prisma.$ModerationActionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ModerationActions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModerationActionCountArgs} args - Arguments to filter ModerationActions to count.
     * @example
     * // Count the number of ModerationActions
     * const count = await prisma.moderationAction.count({
     *   where: {
     *     // ... the filter for the ModerationActions we want to count
     *   }
     * })
    **/
    count<T extends ModerationActionCountArgs>(
      args?: Subset<T, ModerationActionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ModerationActionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ModerationAction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModerationActionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ModerationActionAggregateArgs>(args: Subset<T, ModerationActionAggregateArgs>): Prisma.PrismaPromise<GetModerationActionAggregateType<T>>

    /**
     * Group by ModerationAction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModerationActionGroupByArgs} args - Group by arguments.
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
      T extends ModerationActionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ModerationActionGroupByArgs['orderBy'] }
        : { orderBy?: ModerationActionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ModerationActionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetModerationActionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ModerationAction model
   */
  readonly fields: ModerationActionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ModerationAction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ModerationActionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    report<T extends ReportDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ReportDefaultArgs<ExtArgs>>): Prisma__ReportClient<$Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    adminUser<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ModerationAction model
   */ 
  interface ModerationActionFieldRefs {
    readonly id: FieldRef<"ModerationAction", 'String'>
    readonly reportId: FieldRef<"ModerationAction", 'String'>
    readonly adminUserId: FieldRef<"ModerationAction", 'String'>
    readonly actionType: FieldRef<"ModerationAction", 'ModerationActionType'>
    readonly note: FieldRef<"ModerationAction", 'String'>
    readonly createdAt: FieldRef<"ModerationAction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ModerationAction findUnique
   */
  export type ModerationActionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * Filter, which ModerationAction to fetch.
     */
    where: ModerationActionWhereUniqueInput
  }

  /**
   * ModerationAction findUniqueOrThrow
   */
  export type ModerationActionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * Filter, which ModerationAction to fetch.
     */
    where: ModerationActionWhereUniqueInput
  }

  /**
   * ModerationAction findFirst
   */
  export type ModerationActionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * Filter, which ModerationAction to fetch.
     */
    where?: ModerationActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ModerationActions to fetch.
     */
    orderBy?: ModerationActionOrderByWithRelationInput | ModerationActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ModerationActions.
     */
    cursor?: ModerationActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ModerationActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ModerationActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ModerationActions.
     */
    distinct?: ModerationActionScalarFieldEnum | ModerationActionScalarFieldEnum[]
  }

  /**
   * ModerationAction findFirstOrThrow
   */
  export type ModerationActionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * Filter, which ModerationAction to fetch.
     */
    where?: ModerationActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ModerationActions to fetch.
     */
    orderBy?: ModerationActionOrderByWithRelationInput | ModerationActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ModerationActions.
     */
    cursor?: ModerationActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ModerationActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ModerationActions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ModerationActions.
     */
    distinct?: ModerationActionScalarFieldEnum | ModerationActionScalarFieldEnum[]
  }

  /**
   * ModerationAction findMany
   */
  export type ModerationActionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * Filter, which ModerationActions to fetch.
     */
    where?: ModerationActionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ModerationActions to fetch.
     */
    orderBy?: ModerationActionOrderByWithRelationInput | ModerationActionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ModerationActions.
     */
    cursor?: ModerationActionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ModerationActions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ModerationActions.
     */
    skip?: number
    distinct?: ModerationActionScalarFieldEnum | ModerationActionScalarFieldEnum[]
  }

  /**
   * ModerationAction create
   */
  export type ModerationActionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * The data needed to create a ModerationAction.
     */
    data: XOR<ModerationActionCreateInput, ModerationActionUncheckedCreateInput>
  }

  /**
   * ModerationAction createMany
   */
  export type ModerationActionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ModerationActions.
     */
    data: ModerationActionCreateManyInput | ModerationActionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ModerationAction createManyAndReturn
   */
  export type ModerationActionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ModerationActions.
     */
    data: ModerationActionCreateManyInput | ModerationActionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ModerationAction update
   */
  export type ModerationActionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * The data needed to update a ModerationAction.
     */
    data: XOR<ModerationActionUpdateInput, ModerationActionUncheckedUpdateInput>
    /**
     * Choose, which ModerationAction to update.
     */
    where: ModerationActionWhereUniqueInput
  }

  /**
   * ModerationAction updateMany
   */
  export type ModerationActionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ModerationActions.
     */
    data: XOR<ModerationActionUpdateManyMutationInput, ModerationActionUncheckedUpdateManyInput>
    /**
     * Filter which ModerationActions to update
     */
    where?: ModerationActionWhereInput
  }

  /**
   * ModerationAction upsert
   */
  export type ModerationActionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * The filter to search for the ModerationAction to update in case it exists.
     */
    where: ModerationActionWhereUniqueInput
    /**
     * In case the ModerationAction found by the `where` argument doesn't exist, create a new ModerationAction with this data.
     */
    create: XOR<ModerationActionCreateInput, ModerationActionUncheckedCreateInput>
    /**
     * In case the ModerationAction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ModerationActionUpdateInput, ModerationActionUncheckedUpdateInput>
  }

  /**
   * ModerationAction delete
   */
  export type ModerationActionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
    /**
     * Filter which ModerationAction to delete.
     */
    where: ModerationActionWhereUniqueInput
  }

  /**
   * ModerationAction deleteMany
   */
  export type ModerationActionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ModerationActions to delete
     */
    where?: ModerationActionWhereInput
  }

  /**
   * ModerationAction without action
   */
  export type ModerationActionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModerationAction
     */
    select?: ModerationActionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModerationActionInclude<ExtArgs> | null
  }


  /**
   * Model ArtistSelection
   */

  export type AggregateArtistSelection = {
    _count: ArtistSelectionCountAggregateOutputType | null
    _min: ArtistSelectionMinAggregateOutputType | null
    _max: ArtistSelectionMaxAggregateOutputType | null
  }

  export type ArtistSelectionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    artistId: string | null
    active: boolean | null
    selectedAt: Date | null
    endedAt: Date | null
  }

  export type ArtistSelectionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    artistId: string | null
    active: boolean | null
    selectedAt: Date | null
    endedAt: Date | null
  }

  export type ArtistSelectionCountAggregateOutputType = {
    id: number
    userId: number
    artistId: number
    active: number
    selectedAt: number
    endedAt: number
    _all: number
  }


  export type ArtistSelectionMinAggregateInputType = {
    id?: true
    userId?: true
    artistId?: true
    active?: true
    selectedAt?: true
    endedAt?: true
  }

  export type ArtistSelectionMaxAggregateInputType = {
    id?: true
    userId?: true
    artistId?: true
    active?: true
    selectedAt?: true
    endedAt?: true
  }

  export type ArtistSelectionCountAggregateInputType = {
    id?: true
    userId?: true
    artistId?: true
    active?: true
    selectedAt?: true
    endedAt?: true
    _all?: true
  }

  export type ArtistSelectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArtistSelection to aggregate.
     */
    where?: ArtistSelectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArtistSelections to fetch.
     */
    orderBy?: ArtistSelectionOrderByWithRelationInput | ArtistSelectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArtistSelectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArtistSelections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArtistSelections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ArtistSelections
    **/
    _count?: true | ArtistSelectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArtistSelectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArtistSelectionMaxAggregateInputType
  }

  export type GetArtistSelectionAggregateType<T extends ArtistSelectionAggregateArgs> = {
        [P in keyof T & keyof AggregateArtistSelection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArtistSelection[P]>
      : GetScalarType<T[P], AggregateArtistSelection[P]>
  }




  export type ArtistSelectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArtistSelectionWhereInput
    orderBy?: ArtistSelectionOrderByWithAggregationInput | ArtistSelectionOrderByWithAggregationInput[]
    by: ArtistSelectionScalarFieldEnum[] | ArtistSelectionScalarFieldEnum
    having?: ArtistSelectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArtistSelectionCountAggregateInputType | true
    _min?: ArtistSelectionMinAggregateInputType
    _max?: ArtistSelectionMaxAggregateInputType
  }

  export type ArtistSelectionGroupByOutputType = {
    id: string
    userId: string
    artistId: string
    active: boolean
    selectedAt: Date
    endedAt: Date | null
    _count: ArtistSelectionCountAggregateOutputType | null
    _min: ArtistSelectionMinAggregateOutputType | null
    _max: ArtistSelectionMaxAggregateOutputType | null
  }

  type GetArtistSelectionGroupByPayload<T extends ArtistSelectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArtistSelectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArtistSelectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArtistSelectionGroupByOutputType[P]>
            : GetScalarType<T[P], ArtistSelectionGroupByOutputType[P]>
        }
      >
    >


  export type ArtistSelectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    artistId?: boolean
    active?: boolean
    selectedAt?: boolean
    endedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    artist?: boolean | ArtistDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artistSelection"]>

  export type ArtistSelectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    artistId?: boolean
    active?: boolean
    selectedAt?: boolean
    endedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    artist?: boolean | ArtistDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["artistSelection"]>

  export type ArtistSelectionSelectScalar = {
    id?: boolean
    userId?: boolean
    artistId?: boolean
    active?: boolean
    selectedAt?: boolean
    endedAt?: boolean
  }

  export type ArtistSelectionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    artist?: boolean | ArtistDefaultArgs<ExtArgs>
  }
  export type ArtistSelectionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    artist?: boolean | ArtistDefaultArgs<ExtArgs>
  }

  export type $ArtistSelectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ArtistSelection"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      artist: Prisma.$ArtistPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      artistId: string
      active: boolean
      selectedAt: Date
      endedAt: Date | null
    }, ExtArgs["result"]["artistSelection"]>
    composites: {}
  }

  type ArtistSelectionGetPayload<S extends boolean | null | undefined | ArtistSelectionDefaultArgs> = $Result.GetResult<Prisma.$ArtistSelectionPayload, S>

  type ArtistSelectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ArtistSelectionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ArtistSelectionCountAggregateInputType | true
    }

  export interface ArtistSelectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ArtistSelection'], meta: { name: 'ArtistSelection' } }
    /**
     * Find zero or one ArtistSelection that matches the filter.
     * @param {ArtistSelectionFindUniqueArgs} args - Arguments to find a ArtistSelection
     * @example
     * // Get one ArtistSelection
     * const artistSelection = await prisma.artistSelection.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArtistSelectionFindUniqueArgs>(args: SelectSubset<T, ArtistSelectionFindUniqueArgs<ExtArgs>>): Prisma__ArtistSelectionClient<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ArtistSelection that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ArtistSelectionFindUniqueOrThrowArgs} args - Arguments to find a ArtistSelection
     * @example
     * // Get one ArtistSelection
     * const artistSelection = await prisma.artistSelection.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArtistSelectionFindUniqueOrThrowArgs>(args: SelectSubset<T, ArtistSelectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArtistSelectionClient<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ArtistSelection that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistSelectionFindFirstArgs} args - Arguments to find a ArtistSelection
     * @example
     * // Get one ArtistSelection
     * const artistSelection = await prisma.artistSelection.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArtistSelectionFindFirstArgs>(args?: SelectSubset<T, ArtistSelectionFindFirstArgs<ExtArgs>>): Prisma__ArtistSelectionClient<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ArtistSelection that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistSelectionFindFirstOrThrowArgs} args - Arguments to find a ArtistSelection
     * @example
     * // Get one ArtistSelection
     * const artistSelection = await prisma.artistSelection.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArtistSelectionFindFirstOrThrowArgs>(args?: SelectSubset<T, ArtistSelectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArtistSelectionClient<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ArtistSelections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistSelectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ArtistSelections
     * const artistSelections = await prisma.artistSelection.findMany()
     * 
     * // Get first 10 ArtistSelections
     * const artistSelections = await prisma.artistSelection.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const artistSelectionWithIdOnly = await prisma.artistSelection.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArtistSelectionFindManyArgs>(args?: SelectSubset<T, ArtistSelectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ArtistSelection.
     * @param {ArtistSelectionCreateArgs} args - Arguments to create a ArtistSelection.
     * @example
     * // Create one ArtistSelection
     * const ArtistSelection = await prisma.artistSelection.create({
     *   data: {
     *     // ... data to create a ArtistSelection
     *   }
     * })
     * 
     */
    create<T extends ArtistSelectionCreateArgs>(args: SelectSubset<T, ArtistSelectionCreateArgs<ExtArgs>>): Prisma__ArtistSelectionClient<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ArtistSelections.
     * @param {ArtistSelectionCreateManyArgs} args - Arguments to create many ArtistSelections.
     * @example
     * // Create many ArtistSelections
     * const artistSelection = await prisma.artistSelection.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArtistSelectionCreateManyArgs>(args?: SelectSubset<T, ArtistSelectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ArtistSelections and returns the data saved in the database.
     * @param {ArtistSelectionCreateManyAndReturnArgs} args - Arguments to create many ArtistSelections.
     * @example
     * // Create many ArtistSelections
     * const artistSelection = await prisma.artistSelection.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ArtistSelections and only return the `id`
     * const artistSelectionWithIdOnly = await prisma.artistSelection.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArtistSelectionCreateManyAndReturnArgs>(args?: SelectSubset<T, ArtistSelectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ArtistSelection.
     * @param {ArtistSelectionDeleteArgs} args - Arguments to delete one ArtistSelection.
     * @example
     * // Delete one ArtistSelection
     * const ArtistSelection = await prisma.artistSelection.delete({
     *   where: {
     *     // ... filter to delete one ArtistSelection
     *   }
     * })
     * 
     */
    delete<T extends ArtistSelectionDeleteArgs>(args: SelectSubset<T, ArtistSelectionDeleteArgs<ExtArgs>>): Prisma__ArtistSelectionClient<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ArtistSelection.
     * @param {ArtistSelectionUpdateArgs} args - Arguments to update one ArtistSelection.
     * @example
     * // Update one ArtistSelection
     * const artistSelection = await prisma.artistSelection.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArtistSelectionUpdateArgs>(args: SelectSubset<T, ArtistSelectionUpdateArgs<ExtArgs>>): Prisma__ArtistSelectionClient<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ArtistSelections.
     * @param {ArtistSelectionDeleteManyArgs} args - Arguments to filter ArtistSelections to delete.
     * @example
     * // Delete a few ArtistSelections
     * const { count } = await prisma.artistSelection.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArtistSelectionDeleteManyArgs>(args?: SelectSubset<T, ArtistSelectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArtistSelections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistSelectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ArtistSelections
     * const artistSelection = await prisma.artistSelection.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArtistSelectionUpdateManyArgs>(args: SelectSubset<T, ArtistSelectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ArtistSelection.
     * @param {ArtistSelectionUpsertArgs} args - Arguments to update or create a ArtistSelection.
     * @example
     * // Update or create a ArtistSelection
     * const artistSelection = await prisma.artistSelection.upsert({
     *   create: {
     *     // ... data to create a ArtistSelection
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ArtistSelection we want to update
     *   }
     * })
     */
    upsert<T extends ArtistSelectionUpsertArgs>(args: SelectSubset<T, ArtistSelectionUpsertArgs<ExtArgs>>): Prisma__ArtistSelectionClient<$Result.GetResult<Prisma.$ArtistSelectionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ArtistSelections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistSelectionCountArgs} args - Arguments to filter ArtistSelections to count.
     * @example
     * // Count the number of ArtistSelections
     * const count = await prisma.artistSelection.count({
     *   where: {
     *     // ... the filter for the ArtistSelections we want to count
     *   }
     * })
    **/
    count<T extends ArtistSelectionCountArgs>(
      args?: Subset<T, ArtistSelectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArtistSelectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ArtistSelection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistSelectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ArtistSelectionAggregateArgs>(args: Subset<T, ArtistSelectionAggregateArgs>): Prisma.PrismaPromise<GetArtistSelectionAggregateType<T>>

    /**
     * Group by ArtistSelection.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArtistSelectionGroupByArgs} args - Group by arguments.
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
      T extends ArtistSelectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArtistSelectionGroupByArgs['orderBy'] }
        : { orderBy?: ArtistSelectionGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ArtistSelectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArtistSelectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ArtistSelection model
   */
  readonly fields: ArtistSelectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ArtistSelection.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArtistSelectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    artist<T extends ArtistDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArtistDefaultArgs<ExtArgs>>): Prisma__ArtistClient<$Result.GetResult<Prisma.$ArtistPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the ArtistSelection model
   */ 
  interface ArtistSelectionFieldRefs {
    readonly id: FieldRef<"ArtistSelection", 'String'>
    readonly userId: FieldRef<"ArtistSelection", 'String'>
    readonly artistId: FieldRef<"ArtistSelection", 'String'>
    readonly active: FieldRef<"ArtistSelection", 'Boolean'>
    readonly selectedAt: FieldRef<"ArtistSelection", 'DateTime'>
    readonly endedAt: FieldRef<"ArtistSelection", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ArtistSelection findUnique
   */
  export type ArtistSelectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * Filter, which ArtistSelection to fetch.
     */
    where: ArtistSelectionWhereUniqueInput
  }

  /**
   * ArtistSelection findUniqueOrThrow
   */
  export type ArtistSelectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * Filter, which ArtistSelection to fetch.
     */
    where: ArtistSelectionWhereUniqueInput
  }

  /**
   * ArtistSelection findFirst
   */
  export type ArtistSelectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * Filter, which ArtistSelection to fetch.
     */
    where?: ArtistSelectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArtistSelections to fetch.
     */
    orderBy?: ArtistSelectionOrderByWithRelationInput | ArtistSelectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArtistSelections.
     */
    cursor?: ArtistSelectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArtistSelections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArtistSelections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArtistSelections.
     */
    distinct?: ArtistSelectionScalarFieldEnum | ArtistSelectionScalarFieldEnum[]
  }

  /**
   * ArtistSelection findFirstOrThrow
   */
  export type ArtistSelectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * Filter, which ArtistSelection to fetch.
     */
    where?: ArtistSelectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArtistSelections to fetch.
     */
    orderBy?: ArtistSelectionOrderByWithRelationInput | ArtistSelectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArtistSelections.
     */
    cursor?: ArtistSelectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArtistSelections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArtistSelections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArtistSelections.
     */
    distinct?: ArtistSelectionScalarFieldEnum | ArtistSelectionScalarFieldEnum[]
  }

  /**
   * ArtistSelection findMany
   */
  export type ArtistSelectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * Filter, which ArtistSelections to fetch.
     */
    where?: ArtistSelectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArtistSelections to fetch.
     */
    orderBy?: ArtistSelectionOrderByWithRelationInput | ArtistSelectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ArtistSelections.
     */
    cursor?: ArtistSelectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArtistSelections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArtistSelections.
     */
    skip?: number
    distinct?: ArtistSelectionScalarFieldEnum | ArtistSelectionScalarFieldEnum[]
  }

  /**
   * ArtistSelection create
   */
  export type ArtistSelectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * The data needed to create a ArtistSelection.
     */
    data: XOR<ArtistSelectionCreateInput, ArtistSelectionUncheckedCreateInput>
  }

  /**
   * ArtistSelection createMany
   */
  export type ArtistSelectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ArtistSelections.
     */
    data: ArtistSelectionCreateManyInput | ArtistSelectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArtistSelection createManyAndReturn
   */
  export type ArtistSelectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ArtistSelections.
     */
    data: ArtistSelectionCreateManyInput | ArtistSelectionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ArtistSelection update
   */
  export type ArtistSelectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * The data needed to update a ArtistSelection.
     */
    data: XOR<ArtistSelectionUpdateInput, ArtistSelectionUncheckedUpdateInput>
    /**
     * Choose, which ArtistSelection to update.
     */
    where: ArtistSelectionWhereUniqueInput
  }

  /**
   * ArtistSelection updateMany
   */
  export type ArtistSelectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ArtistSelections.
     */
    data: XOR<ArtistSelectionUpdateManyMutationInput, ArtistSelectionUncheckedUpdateManyInput>
    /**
     * Filter which ArtistSelections to update
     */
    where?: ArtistSelectionWhereInput
  }

  /**
   * ArtistSelection upsert
   */
  export type ArtistSelectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * The filter to search for the ArtistSelection to update in case it exists.
     */
    where: ArtistSelectionWhereUniqueInput
    /**
     * In case the ArtistSelection found by the `where` argument doesn't exist, create a new ArtistSelection with this data.
     */
    create: XOR<ArtistSelectionCreateInput, ArtistSelectionUncheckedCreateInput>
    /**
     * In case the ArtistSelection was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArtistSelectionUpdateInput, ArtistSelectionUncheckedUpdateInput>
  }

  /**
   * ArtistSelection delete
   */
  export type ArtistSelectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
    /**
     * Filter which ArtistSelection to delete.
     */
    where: ArtistSelectionWhereUniqueInput
  }

  /**
   * ArtistSelection deleteMany
   */
  export type ArtistSelectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArtistSelections to delete
     */
    where?: ArtistSelectionWhereInput
  }

  /**
   * ArtistSelection without action
   */
  export type ArtistSelectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArtistSelection
     */
    select?: ArtistSelectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArtistSelectionInclude<ExtArgs> | null
  }


  /**
   * Model MessageRecipient
   */

  export type AggregateMessageRecipient = {
    _count: MessageRecipientCountAggregateOutputType | null
    _min: MessageRecipientMinAggregateOutputType | null
    _max: MessageRecipientMaxAggregateOutputType | null
  }

  export type MessageRecipientMinAggregateOutputType = {
    id: string | null
    messageId: string | null
    userId: string | null
    deliveredAt: Date | null
    readAt: Date | null
  }

  export type MessageRecipientMaxAggregateOutputType = {
    id: string | null
    messageId: string | null
    userId: string | null
    deliveredAt: Date | null
    readAt: Date | null
  }

  export type MessageRecipientCountAggregateOutputType = {
    id: number
    messageId: number
    userId: number
    deliveredAt: number
    readAt: number
    _all: number
  }


  export type MessageRecipientMinAggregateInputType = {
    id?: true
    messageId?: true
    userId?: true
    deliveredAt?: true
    readAt?: true
  }

  export type MessageRecipientMaxAggregateInputType = {
    id?: true
    messageId?: true
    userId?: true
    deliveredAt?: true
    readAt?: true
  }

  export type MessageRecipientCountAggregateInputType = {
    id?: true
    messageId?: true
    userId?: true
    deliveredAt?: true
    readAt?: true
    _all?: true
  }

  export type MessageRecipientAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MessageRecipient to aggregate.
     */
    where?: MessageRecipientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MessageRecipients to fetch.
     */
    orderBy?: MessageRecipientOrderByWithRelationInput | MessageRecipientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MessageRecipientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MessageRecipients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MessageRecipients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MessageRecipients
    **/
    _count?: true | MessageRecipientCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MessageRecipientMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MessageRecipientMaxAggregateInputType
  }

  export type GetMessageRecipientAggregateType<T extends MessageRecipientAggregateArgs> = {
        [P in keyof T & keyof AggregateMessageRecipient]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMessageRecipient[P]>
      : GetScalarType<T[P], AggregateMessageRecipient[P]>
  }




  export type MessageRecipientGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MessageRecipientWhereInput
    orderBy?: MessageRecipientOrderByWithAggregationInput | MessageRecipientOrderByWithAggregationInput[]
    by: MessageRecipientScalarFieldEnum[] | MessageRecipientScalarFieldEnum
    having?: MessageRecipientScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MessageRecipientCountAggregateInputType | true
    _min?: MessageRecipientMinAggregateInputType
    _max?: MessageRecipientMaxAggregateInputType
  }

  export type MessageRecipientGroupByOutputType = {
    id: string
    messageId: string
    userId: string
    deliveredAt: Date
    readAt: Date | null
    _count: MessageRecipientCountAggregateOutputType | null
    _min: MessageRecipientMinAggregateOutputType | null
    _max: MessageRecipientMaxAggregateOutputType | null
  }

  type GetMessageRecipientGroupByPayload<T extends MessageRecipientGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MessageRecipientGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MessageRecipientGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MessageRecipientGroupByOutputType[P]>
            : GetScalarType<T[P], MessageRecipientGroupByOutputType[P]>
        }
      >
    >


  export type MessageRecipientSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    messageId?: boolean
    userId?: boolean
    deliveredAt?: boolean
    readAt?: boolean
    message?: boolean | ArtistMessageDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["messageRecipient"]>

  export type MessageRecipientSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    messageId?: boolean
    userId?: boolean
    deliveredAt?: boolean
    readAt?: boolean
    message?: boolean | ArtistMessageDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["messageRecipient"]>

  export type MessageRecipientSelectScalar = {
    id?: boolean
    messageId?: boolean
    userId?: boolean
    deliveredAt?: boolean
    readAt?: boolean
  }

  export type MessageRecipientInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    message?: boolean | ArtistMessageDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type MessageRecipientIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    message?: boolean | ArtistMessageDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $MessageRecipientPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MessageRecipient"
    objects: {
      message: Prisma.$ArtistMessagePayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      messageId: string
      userId: string
      deliveredAt: Date
      readAt: Date | null
    }, ExtArgs["result"]["messageRecipient"]>
    composites: {}
  }

  type MessageRecipientGetPayload<S extends boolean | null | undefined | MessageRecipientDefaultArgs> = $Result.GetResult<Prisma.$MessageRecipientPayload, S>

  type MessageRecipientCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MessageRecipientFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MessageRecipientCountAggregateInputType | true
    }

  export interface MessageRecipientDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MessageRecipient'], meta: { name: 'MessageRecipient' } }
    /**
     * Find zero or one MessageRecipient that matches the filter.
     * @param {MessageRecipientFindUniqueArgs} args - Arguments to find a MessageRecipient
     * @example
     * // Get one MessageRecipient
     * const messageRecipient = await prisma.messageRecipient.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MessageRecipientFindUniqueArgs>(args: SelectSubset<T, MessageRecipientFindUniqueArgs<ExtArgs>>): Prisma__MessageRecipientClient<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one MessageRecipient that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MessageRecipientFindUniqueOrThrowArgs} args - Arguments to find a MessageRecipient
     * @example
     * // Get one MessageRecipient
     * const messageRecipient = await prisma.messageRecipient.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MessageRecipientFindUniqueOrThrowArgs>(args: SelectSubset<T, MessageRecipientFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MessageRecipientClient<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first MessageRecipient that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageRecipientFindFirstArgs} args - Arguments to find a MessageRecipient
     * @example
     * // Get one MessageRecipient
     * const messageRecipient = await prisma.messageRecipient.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MessageRecipientFindFirstArgs>(args?: SelectSubset<T, MessageRecipientFindFirstArgs<ExtArgs>>): Prisma__MessageRecipientClient<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first MessageRecipient that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageRecipientFindFirstOrThrowArgs} args - Arguments to find a MessageRecipient
     * @example
     * // Get one MessageRecipient
     * const messageRecipient = await prisma.messageRecipient.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MessageRecipientFindFirstOrThrowArgs>(args?: SelectSubset<T, MessageRecipientFindFirstOrThrowArgs<ExtArgs>>): Prisma__MessageRecipientClient<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more MessageRecipients that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageRecipientFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MessageRecipients
     * const messageRecipients = await prisma.messageRecipient.findMany()
     * 
     * // Get first 10 MessageRecipients
     * const messageRecipients = await prisma.messageRecipient.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const messageRecipientWithIdOnly = await prisma.messageRecipient.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MessageRecipientFindManyArgs>(args?: SelectSubset<T, MessageRecipientFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a MessageRecipient.
     * @param {MessageRecipientCreateArgs} args - Arguments to create a MessageRecipient.
     * @example
     * // Create one MessageRecipient
     * const MessageRecipient = await prisma.messageRecipient.create({
     *   data: {
     *     // ... data to create a MessageRecipient
     *   }
     * })
     * 
     */
    create<T extends MessageRecipientCreateArgs>(args: SelectSubset<T, MessageRecipientCreateArgs<ExtArgs>>): Prisma__MessageRecipientClient<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many MessageRecipients.
     * @param {MessageRecipientCreateManyArgs} args - Arguments to create many MessageRecipients.
     * @example
     * // Create many MessageRecipients
     * const messageRecipient = await prisma.messageRecipient.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MessageRecipientCreateManyArgs>(args?: SelectSubset<T, MessageRecipientCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MessageRecipients and returns the data saved in the database.
     * @param {MessageRecipientCreateManyAndReturnArgs} args - Arguments to create many MessageRecipients.
     * @example
     * // Create many MessageRecipients
     * const messageRecipient = await prisma.messageRecipient.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MessageRecipients and only return the `id`
     * const messageRecipientWithIdOnly = await prisma.messageRecipient.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MessageRecipientCreateManyAndReturnArgs>(args?: SelectSubset<T, MessageRecipientCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a MessageRecipient.
     * @param {MessageRecipientDeleteArgs} args - Arguments to delete one MessageRecipient.
     * @example
     * // Delete one MessageRecipient
     * const MessageRecipient = await prisma.messageRecipient.delete({
     *   where: {
     *     // ... filter to delete one MessageRecipient
     *   }
     * })
     * 
     */
    delete<T extends MessageRecipientDeleteArgs>(args: SelectSubset<T, MessageRecipientDeleteArgs<ExtArgs>>): Prisma__MessageRecipientClient<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one MessageRecipient.
     * @param {MessageRecipientUpdateArgs} args - Arguments to update one MessageRecipient.
     * @example
     * // Update one MessageRecipient
     * const messageRecipient = await prisma.messageRecipient.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MessageRecipientUpdateArgs>(args: SelectSubset<T, MessageRecipientUpdateArgs<ExtArgs>>): Prisma__MessageRecipientClient<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more MessageRecipients.
     * @param {MessageRecipientDeleteManyArgs} args - Arguments to filter MessageRecipients to delete.
     * @example
     * // Delete a few MessageRecipients
     * const { count } = await prisma.messageRecipient.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MessageRecipientDeleteManyArgs>(args?: SelectSubset<T, MessageRecipientDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MessageRecipients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageRecipientUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MessageRecipients
     * const messageRecipient = await prisma.messageRecipient.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MessageRecipientUpdateManyArgs>(args: SelectSubset<T, MessageRecipientUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one MessageRecipient.
     * @param {MessageRecipientUpsertArgs} args - Arguments to update or create a MessageRecipient.
     * @example
     * // Update or create a MessageRecipient
     * const messageRecipient = await prisma.messageRecipient.upsert({
     *   create: {
     *     // ... data to create a MessageRecipient
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MessageRecipient we want to update
     *   }
     * })
     */
    upsert<T extends MessageRecipientUpsertArgs>(args: SelectSubset<T, MessageRecipientUpsertArgs<ExtArgs>>): Prisma__MessageRecipientClient<$Result.GetResult<Prisma.$MessageRecipientPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of MessageRecipients.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageRecipientCountArgs} args - Arguments to filter MessageRecipients to count.
     * @example
     * // Count the number of MessageRecipients
     * const count = await prisma.messageRecipient.count({
     *   where: {
     *     // ... the filter for the MessageRecipients we want to count
     *   }
     * })
    **/
    count<T extends MessageRecipientCountArgs>(
      args?: Subset<T, MessageRecipientCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MessageRecipientCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MessageRecipient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageRecipientAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MessageRecipientAggregateArgs>(args: Subset<T, MessageRecipientAggregateArgs>): Prisma.PrismaPromise<GetMessageRecipientAggregateType<T>>

    /**
     * Group by MessageRecipient.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MessageRecipientGroupByArgs} args - Group by arguments.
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
      T extends MessageRecipientGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MessageRecipientGroupByArgs['orderBy'] }
        : { orderBy?: MessageRecipientGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MessageRecipientGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMessageRecipientGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MessageRecipient model
   */
  readonly fields: MessageRecipientFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MessageRecipient.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MessageRecipientClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    message<T extends ArtistMessageDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArtistMessageDefaultArgs<ExtArgs>>): Prisma__ArtistMessageClient<$Result.GetResult<Prisma.$ArtistMessagePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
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
   * Fields of the MessageRecipient model
   */ 
  interface MessageRecipientFieldRefs {
    readonly id: FieldRef<"MessageRecipient", 'String'>
    readonly messageId: FieldRef<"MessageRecipient", 'String'>
    readonly userId: FieldRef<"MessageRecipient", 'String'>
    readonly deliveredAt: FieldRef<"MessageRecipient", 'DateTime'>
    readonly readAt: FieldRef<"MessageRecipient", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MessageRecipient findUnique
   */
  export type MessageRecipientFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * Filter, which MessageRecipient to fetch.
     */
    where: MessageRecipientWhereUniqueInput
  }

  /**
   * MessageRecipient findUniqueOrThrow
   */
  export type MessageRecipientFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * Filter, which MessageRecipient to fetch.
     */
    where: MessageRecipientWhereUniqueInput
  }

  /**
   * MessageRecipient findFirst
   */
  export type MessageRecipientFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * Filter, which MessageRecipient to fetch.
     */
    where?: MessageRecipientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MessageRecipients to fetch.
     */
    orderBy?: MessageRecipientOrderByWithRelationInput | MessageRecipientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MessageRecipients.
     */
    cursor?: MessageRecipientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MessageRecipients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MessageRecipients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MessageRecipients.
     */
    distinct?: MessageRecipientScalarFieldEnum | MessageRecipientScalarFieldEnum[]
  }

  /**
   * MessageRecipient findFirstOrThrow
   */
  export type MessageRecipientFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * Filter, which MessageRecipient to fetch.
     */
    where?: MessageRecipientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MessageRecipients to fetch.
     */
    orderBy?: MessageRecipientOrderByWithRelationInput | MessageRecipientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MessageRecipients.
     */
    cursor?: MessageRecipientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MessageRecipients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MessageRecipients.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MessageRecipients.
     */
    distinct?: MessageRecipientScalarFieldEnum | MessageRecipientScalarFieldEnum[]
  }

  /**
   * MessageRecipient findMany
   */
  export type MessageRecipientFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * Filter, which MessageRecipients to fetch.
     */
    where?: MessageRecipientWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MessageRecipients to fetch.
     */
    orderBy?: MessageRecipientOrderByWithRelationInput | MessageRecipientOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MessageRecipients.
     */
    cursor?: MessageRecipientWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MessageRecipients from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MessageRecipients.
     */
    skip?: number
    distinct?: MessageRecipientScalarFieldEnum | MessageRecipientScalarFieldEnum[]
  }

  /**
   * MessageRecipient create
   */
  export type MessageRecipientCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * The data needed to create a MessageRecipient.
     */
    data: XOR<MessageRecipientCreateInput, MessageRecipientUncheckedCreateInput>
  }

  /**
   * MessageRecipient createMany
   */
  export type MessageRecipientCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MessageRecipients.
     */
    data: MessageRecipientCreateManyInput | MessageRecipientCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MessageRecipient createManyAndReturn
   */
  export type MessageRecipientCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many MessageRecipients.
     */
    data: MessageRecipientCreateManyInput | MessageRecipientCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MessageRecipient update
   */
  export type MessageRecipientUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * The data needed to update a MessageRecipient.
     */
    data: XOR<MessageRecipientUpdateInput, MessageRecipientUncheckedUpdateInput>
    /**
     * Choose, which MessageRecipient to update.
     */
    where: MessageRecipientWhereUniqueInput
  }

  /**
   * MessageRecipient updateMany
   */
  export type MessageRecipientUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MessageRecipients.
     */
    data: XOR<MessageRecipientUpdateManyMutationInput, MessageRecipientUncheckedUpdateManyInput>
    /**
     * Filter which MessageRecipients to update
     */
    where?: MessageRecipientWhereInput
  }

  /**
   * MessageRecipient upsert
   */
  export type MessageRecipientUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * The filter to search for the MessageRecipient to update in case it exists.
     */
    where: MessageRecipientWhereUniqueInput
    /**
     * In case the MessageRecipient found by the `where` argument doesn't exist, create a new MessageRecipient with this data.
     */
    create: XOR<MessageRecipientCreateInput, MessageRecipientUncheckedCreateInput>
    /**
     * In case the MessageRecipient was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MessageRecipientUpdateInput, MessageRecipientUncheckedUpdateInput>
  }

  /**
   * MessageRecipient delete
   */
  export type MessageRecipientDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
    /**
     * Filter which MessageRecipient to delete.
     */
    where: MessageRecipientWhereUniqueInput
  }

  /**
   * MessageRecipient deleteMany
   */
  export type MessageRecipientDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MessageRecipients to delete
     */
    where?: MessageRecipientWhereInput
  }

  /**
   * MessageRecipient without action
   */
  export type MessageRecipientDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRecipient
     */
    select?: MessageRecipientSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MessageRecipientInclude<ExtArgs> | null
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


  export const FandomScalarFieldEnum: {
    id: 'id',
    name: 'name',
    locale: 'locale',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FandomScalarFieldEnum = (typeof FandomScalarFieldEnum)[keyof typeof FandomScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    nickname: 'nickname',
    countryCode: 'countryCode',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ArtistScalarFieldEnum: {
    id: 'id',
    fandomId: 'fandomId',
    displayName: 'displayName',
    profileImageUrl: 'profileImageUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ArtistScalarFieldEnum = (typeof ArtistScalarFieldEnum)[keyof typeof ArtistScalarFieldEnum]


  export const CommunityPostScalarFieldEnum: {
    id: 'id',
    fandomId: 'fandomId',
    authorUserId: 'authorUserId',
    body: 'body',
    mediaUrls: 'mediaUrls',
    likeCount: 'likeCount',
    commentCount: 'commentCount',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CommunityPostScalarFieldEnum = (typeof CommunityPostScalarFieldEnum)[keyof typeof CommunityPostScalarFieldEnum]


  export const CommunityCommentScalarFieldEnum: {
    id: 'id',
    postId: 'postId',
    authorUserId: 'authorUserId',
    body: 'body',
    createdAt: 'createdAt'
  };

  export type CommunityCommentScalarFieldEnum = (typeof CommunityCommentScalarFieldEnum)[keyof typeof CommunityCommentScalarFieldEnum]


  export const ArtistMessageScalarFieldEnum: {
    id: 'id',
    fandomId: 'fandomId',
    artistId: 'artistId',
    title: 'title',
    body: 'body',
    sentAt: 'sentAt'
  };

  export type ArtistMessageScalarFieldEnum = (typeof ArtistMessageScalarFieldEnum)[keyof typeof ArtistMessageScalarFieldEnum]


  export const MembershipPlanScalarFieldEnum: {
    id: 'id',
    fandomId: 'fandomId',
    name: 'name',
    priceKRW: 'priceKRW',
    billingCycle: 'billingCycle',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MembershipPlanScalarFieldEnum = (typeof MembershipPlanScalarFieldEnum)[keyof typeof MembershipPlanScalarFieldEnum]


  export const SubscriptionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    membershipPlanId: 'membershipPlanId',
    status: 'status',
    startedAt: 'startedAt',
    endedAt: 'endedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SubscriptionScalarFieldEnum = (typeof SubscriptionScalarFieldEnum)[keyof typeof SubscriptionScalarFieldEnum]


  export const PaymentScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    subscriptionId: 'subscriptionId',
    amountKRW: 'amountKRW',
    provider: 'provider',
    status: 'status',
    paidAt: 'paidAt',
    createdAt: 'createdAt'
  };

  export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum]


  export const ReportScalarFieldEnum: {
    id: 'id',
    reporterUserId: 'reporterUserId',
    targetType: 'targetType',
    targetId: 'targetId',
    reason: 'reason',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type ReportScalarFieldEnum = (typeof ReportScalarFieldEnum)[keyof typeof ReportScalarFieldEnum]


  export const ModerationActionScalarFieldEnum: {
    id: 'id',
    reportId: 'reportId',
    adminUserId: 'adminUserId',
    actionType: 'actionType',
    note: 'note',
    createdAt: 'createdAt'
  };

  export type ModerationActionScalarFieldEnum = (typeof ModerationActionScalarFieldEnum)[keyof typeof ModerationActionScalarFieldEnum]


  export const ArtistSelectionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    artistId: 'artistId',
    active: 'active',
    selectedAt: 'selectedAt',
    endedAt: 'endedAt'
  };

  export type ArtistSelectionScalarFieldEnum = (typeof ArtistSelectionScalarFieldEnum)[keyof typeof ArtistSelectionScalarFieldEnum]


  export const MessageRecipientScalarFieldEnum: {
    id: 'id',
    messageId: 'messageId',
    userId: 'userId',
    deliveredAt: 'deliveredAt',
    readAt: 'readAt'
  };

  export type MessageRecipientScalarFieldEnum = (typeof MessageRecipientScalarFieldEnum)[keyof typeof MessageRecipientScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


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
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'SubscriptionStatus'
   */
  export type EnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus'>
    


  /**
   * Reference to a field of type 'SubscriptionStatus[]'
   */
  export type ListEnumSubscriptionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SubscriptionStatus[]'>
    


  /**
   * Reference to a field of type 'PaymentStatus'
   */
  export type EnumPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentStatus'>
    


  /**
   * Reference to a field of type 'PaymentStatus[]'
   */
  export type ListEnumPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentStatus[]'>
    


  /**
   * Reference to a field of type 'ReportTargetType'
   */
  export type EnumReportTargetTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportTargetType'>
    


  /**
   * Reference to a field of type 'ReportTargetType[]'
   */
  export type ListEnumReportTargetTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportTargetType[]'>
    


  /**
   * Reference to a field of type 'ReportStatus'
   */
  export type EnumReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatus'>
    


  /**
   * Reference to a field of type 'ReportStatus[]'
   */
  export type ListEnumReportStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ReportStatus[]'>
    


  /**
   * Reference to a field of type 'ModerationActionType'
   */
  export type EnumModerationActionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ModerationActionType'>
    


  /**
   * Reference to a field of type 'ModerationActionType[]'
   */
  export type ListEnumModerationActionTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ModerationActionType[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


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


  export type FandomWhereInput = {
    AND?: FandomWhereInput | FandomWhereInput[]
    OR?: FandomWhereInput[]
    NOT?: FandomWhereInput | FandomWhereInput[]
    id?: StringFilter<"Fandom"> | string
    name?: StringFilter<"Fandom"> | string
    locale?: StringFilter<"Fandom"> | string
    status?: StringFilter<"Fandom"> | string
    createdAt?: DateTimeFilter<"Fandom"> | Date | string
    updatedAt?: DateTimeFilter<"Fandom"> | Date | string
    artists?: ArtistListRelationFilter
    plans?: MembershipPlanListRelationFilter
    posts?: CommunityPostListRelationFilter
    messages?: ArtistMessageListRelationFilter
  }

  export type FandomOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    locale?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    artists?: ArtistOrderByRelationAggregateInput
    plans?: MembershipPlanOrderByRelationAggregateInput
    posts?: CommunityPostOrderByRelationAggregateInput
    messages?: ArtistMessageOrderByRelationAggregateInput
  }

  export type FandomWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FandomWhereInput | FandomWhereInput[]
    OR?: FandomWhereInput[]
    NOT?: FandomWhereInput | FandomWhereInput[]
    name?: StringFilter<"Fandom"> | string
    locale?: StringFilter<"Fandom"> | string
    status?: StringFilter<"Fandom"> | string
    createdAt?: DateTimeFilter<"Fandom"> | Date | string
    updatedAt?: DateTimeFilter<"Fandom"> | Date | string
    artists?: ArtistListRelationFilter
    plans?: MembershipPlanListRelationFilter
    posts?: CommunityPostListRelationFilter
    messages?: ArtistMessageListRelationFilter
  }, "id">

  export type FandomOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    locale?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FandomCountOrderByAggregateInput
    _max?: FandomMaxOrderByAggregateInput
    _min?: FandomMinOrderByAggregateInput
  }

  export type FandomScalarWhereWithAggregatesInput = {
    AND?: FandomScalarWhereWithAggregatesInput | FandomScalarWhereWithAggregatesInput[]
    OR?: FandomScalarWhereWithAggregatesInput[]
    NOT?: FandomScalarWhereWithAggregatesInput | FandomScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Fandom"> | string
    name?: StringWithAggregatesFilter<"Fandom"> | string
    locale?: StringWithAggregatesFilter<"Fandom"> | string
    status?: StringWithAggregatesFilter<"Fandom"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Fandom"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Fandom"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    nickname?: StringFilter<"User"> | string
    countryCode?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    posts?: CommunityPostListRelationFilter
    comments?: CommunityCommentListRelationFilter
    subscriptions?: SubscriptionListRelationFilter
    payments?: PaymentListRelationFilter
    reports?: ReportListRelationFilter
    moderationActions?: ModerationActionListRelationFilter
    artistSelections?: ArtistSelectionListRelationFilter
    messageRecipients?: MessageRecipientListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    nickname?: SortOrder
    countryCode?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    posts?: CommunityPostOrderByRelationAggregateInput
    comments?: CommunityCommentOrderByRelationAggregateInput
    subscriptions?: SubscriptionOrderByRelationAggregateInput
    payments?: PaymentOrderByRelationAggregateInput
    reports?: ReportOrderByRelationAggregateInput
    moderationActions?: ModerationActionOrderByRelationAggregateInput
    artistSelections?: ArtistSelectionOrderByRelationAggregateInput
    messageRecipients?: MessageRecipientOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    nickname?: StringFilter<"User"> | string
    countryCode?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    posts?: CommunityPostListRelationFilter
    comments?: CommunityCommentListRelationFilter
    subscriptions?: SubscriptionListRelationFilter
    payments?: PaymentListRelationFilter
    reports?: ReportListRelationFilter
    moderationActions?: ModerationActionListRelationFilter
    artistSelections?: ArtistSelectionListRelationFilter
    messageRecipients?: MessageRecipientListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    nickname?: SortOrder
    countryCode?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    nickname?: StringWithAggregatesFilter<"User"> | string
    countryCode?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ArtistWhereInput = {
    AND?: ArtistWhereInput | ArtistWhereInput[]
    OR?: ArtistWhereInput[]
    NOT?: ArtistWhereInput | ArtistWhereInput[]
    id?: StringFilter<"Artist"> | string
    fandomId?: StringFilter<"Artist"> | string
    displayName?: StringFilter<"Artist"> | string
    profileImageUrl?: StringNullableFilter<"Artist"> | string | null
    createdAt?: DateTimeFilter<"Artist"> | Date | string
    updatedAt?: DateTimeFilter<"Artist"> | Date | string
    fandom?: XOR<FandomRelationFilter, FandomWhereInput>
    messages?: ArtistMessageListRelationFilter
    selectedByUsers?: ArtistSelectionListRelationFilter
  }

  export type ArtistOrderByWithRelationInput = {
    id?: SortOrder
    fandomId?: SortOrder
    displayName?: SortOrder
    profileImageUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    fandom?: FandomOrderByWithRelationInput
    messages?: ArtistMessageOrderByRelationAggregateInput
    selectedByUsers?: ArtistSelectionOrderByRelationAggregateInput
  }

  export type ArtistWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ArtistWhereInput | ArtistWhereInput[]
    OR?: ArtistWhereInput[]
    NOT?: ArtistWhereInput | ArtistWhereInput[]
    fandomId?: StringFilter<"Artist"> | string
    displayName?: StringFilter<"Artist"> | string
    profileImageUrl?: StringNullableFilter<"Artist"> | string | null
    createdAt?: DateTimeFilter<"Artist"> | Date | string
    updatedAt?: DateTimeFilter<"Artist"> | Date | string
    fandom?: XOR<FandomRelationFilter, FandomWhereInput>
    messages?: ArtistMessageListRelationFilter
    selectedByUsers?: ArtistSelectionListRelationFilter
  }, "id">

  export type ArtistOrderByWithAggregationInput = {
    id?: SortOrder
    fandomId?: SortOrder
    displayName?: SortOrder
    profileImageUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ArtistCountOrderByAggregateInput
    _max?: ArtistMaxOrderByAggregateInput
    _min?: ArtistMinOrderByAggregateInput
  }

  export type ArtistScalarWhereWithAggregatesInput = {
    AND?: ArtistScalarWhereWithAggregatesInput | ArtistScalarWhereWithAggregatesInput[]
    OR?: ArtistScalarWhereWithAggregatesInput[]
    NOT?: ArtistScalarWhereWithAggregatesInput | ArtistScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Artist"> | string
    fandomId?: StringWithAggregatesFilter<"Artist"> | string
    displayName?: StringWithAggregatesFilter<"Artist"> | string
    profileImageUrl?: StringNullableWithAggregatesFilter<"Artist"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Artist"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Artist"> | Date | string
  }

  export type CommunityPostWhereInput = {
    AND?: CommunityPostWhereInput | CommunityPostWhereInput[]
    OR?: CommunityPostWhereInput[]
    NOT?: CommunityPostWhereInput | CommunityPostWhereInput[]
    id?: StringFilter<"CommunityPost"> | string
    fandomId?: StringFilter<"CommunityPost"> | string
    authorUserId?: StringFilter<"CommunityPost"> | string
    body?: StringFilter<"CommunityPost"> | string
    mediaUrls?: StringNullableListFilter<"CommunityPost">
    likeCount?: IntFilter<"CommunityPost"> | number
    commentCount?: IntFilter<"CommunityPost"> | number
    createdAt?: DateTimeFilter<"CommunityPost"> | Date | string
    updatedAt?: DateTimeFilter<"CommunityPost"> | Date | string
    fandom?: XOR<FandomRelationFilter, FandomWhereInput>
    author?: XOR<UserRelationFilter, UserWhereInput>
    comments?: CommunityCommentListRelationFilter
  }

  export type CommunityPostOrderByWithRelationInput = {
    id?: SortOrder
    fandomId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    mediaUrls?: SortOrder
    likeCount?: SortOrder
    commentCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    fandom?: FandomOrderByWithRelationInput
    author?: UserOrderByWithRelationInput
    comments?: CommunityCommentOrderByRelationAggregateInput
  }

  export type CommunityPostWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CommunityPostWhereInput | CommunityPostWhereInput[]
    OR?: CommunityPostWhereInput[]
    NOT?: CommunityPostWhereInput | CommunityPostWhereInput[]
    fandomId?: StringFilter<"CommunityPost"> | string
    authorUserId?: StringFilter<"CommunityPost"> | string
    body?: StringFilter<"CommunityPost"> | string
    mediaUrls?: StringNullableListFilter<"CommunityPost">
    likeCount?: IntFilter<"CommunityPost"> | number
    commentCount?: IntFilter<"CommunityPost"> | number
    createdAt?: DateTimeFilter<"CommunityPost"> | Date | string
    updatedAt?: DateTimeFilter<"CommunityPost"> | Date | string
    fandom?: XOR<FandomRelationFilter, FandomWhereInput>
    author?: XOR<UserRelationFilter, UserWhereInput>
    comments?: CommunityCommentListRelationFilter
  }, "id">

  export type CommunityPostOrderByWithAggregationInput = {
    id?: SortOrder
    fandomId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    mediaUrls?: SortOrder
    likeCount?: SortOrder
    commentCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CommunityPostCountOrderByAggregateInput
    _avg?: CommunityPostAvgOrderByAggregateInput
    _max?: CommunityPostMaxOrderByAggregateInput
    _min?: CommunityPostMinOrderByAggregateInput
    _sum?: CommunityPostSumOrderByAggregateInput
  }

  export type CommunityPostScalarWhereWithAggregatesInput = {
    AND?: CommunityPostScalarWhereWithAggregatesInput | CommunityPostScalarWhereWithAggregatesInput[]
    OR?: CommunityPostScalarWhereWithAggregatesInput[]
    NOT?: CommunityPostScalarWhereWithAggregatesInput | CommunityPostScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CommunityPost"> | string
    fandomId?: StringWithAggregatesFilter<"CommunityPost"> | string
    authorUserId?: StringWithAggregatesFilter<"CommunityPost"> | string
    body?: StringWithAggregatesFilter<"CommunityPost"> | string
    mediaUrls?: StringNullableListFilter<"CommunityPost">
    likeCount?: IntWithAggregatesFilter<"CommunityPost"> | number
    commentCount?: IntWithAggregatesFilter<"CommunityPost"> | number
    createdAt?: DateTimeWithAggregatesFilter<"CommunityPost"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CommunityPost"> | Date | string
  }

  export type CommunityCommentWhereInput = {
    AND?: CommunityCommentWhereInput | CommunityCommentWhereInput[]
    OR?: CommunityCommentWhereInput[]
    NOT?: CommunityCommentWhereInput | CommunityCommentWhereInput[]
    id?: StringFilter<"CommunityComment"> | string
    postId?: StringFilter<"CommunityComment"> | string
    authorUserId?: StringFilter<"CommunityComment"> | string
    body?: StringFilter<"CommunityComment"> | string
    createdAt?: DateTimeFilter<"CommunityComment"> | Date | string
    post?: XOR<CommunityPostRelationFilter, CommunityPostWhereInput>
    author?: XOR<UserRelationFilter, UserWhereInput>
  }

  export type CommunityCommentOrderByWithRelationInput = {
    id?: SortOrder
    postId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    createdAt?: SortOrder
    post?: CommunityPostOrderByWithRelationInput
    author?: UserOrderByWithRelationInput
  }

  export type CommunityCommentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CommunityCommentWhereInput | CommunityCommentWhereInput[]
    OR?: CommunityCommentWhereInput[]
    NOT?: CommunityCommentWhereInput | CommunityCommentWhereInput[]
    postId?: StringFilter<"CommunityComment"> | string
    authorUserId?: StringFilter<"CommunityComment"> | string
    body?: StringFilter<"CommunityComment"> | string
    createdAt?: DateTimeFilter<"CommunityComment"> | Date | string
    post?: XOR<CommunityPostRelationFilter, CommunityPostWhereInput>
    author?: XOR<UserRelationFilter, UserWhereInput>
  }, "id">

  export type CommunityCommentOrderByWithAggregationInput = {
    id?: SortOrder
    postId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    createdAt?: SortOrder
    _count?: CommunityCommentCountOrderByAggregateInput
    _max?: CommunityCommentMaxOrderByAggregateInput
    _min?: CommunityCommentMinOrderByAggregateInput
  }

  export type CommunityCommentScalarWhereWithAggregatesInput = {
    AND?: CommunityCommentScalarWhereWithAggregatesInput | CommunityCommentScalarWhereWithAggregatesInput[]
    OR?: CommunityCommentScalarWhereWithAggregatesInput[]
    NOT?: CommunityCommentScalarWhereWithAggregatesInput | CommunityCommentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CommunityComment"> | string
    postId?: StringWithAggregatesFilter<"CommunityComment"> | string
    authorUserId?: StringWithAggregatesFilter<"CommunityComment"> | string
    body?: StringWithAggregatesFilter<"CommunityComment"> | string
    createdAt?: DateTimeWithAggregatesFilter<"CommunityComment"> | Date | string
  }

  export type ArtistMessageWhereInput = {
    AND?: ArtistMessageWhereInput | ArtistMessageWhereInput[]
    OR?: ArtistMessageWhereInput[]
    NOT?: ArtistMessageWhereInput | ArtistMessageWhereInput[]
    id?: StringFilter<"ArtistMessage"> | string
    fandomId?: StringFilter<"ArtistMessage"> | string
    artistId?: StringFilter<"ArtistMessage"> | string
    title?: StringFilter<"ArtistMessage"> | string
    body?: StringFilter<"ArtistMessage"> | string
    sentAt?: DateTimeFilter<"ArtistMessage"> | Date | string
    fandom?: XOR<FandomRelationFilter, FandomWhereInput>
    artist?: XOR<ArtistRelationFilter, ArtistWhereInput>
    recipients?: MessageRecipientListRelationFilter
  }

  export type ArtistMessageOrderByWithRelationInput = {
    id?: SortOrder
    fandomId?: SortOrder
    artistId?: SortOrder
    title?: SortOrder
    body?: SortOrder
    sentAt?: SortOrder
    fandom?: FandomOrderByWithRelationInput
    artist?: ArtistOrderByWithRelationInput
    recipients?: MessageRecipientOrderByRelationAggregateInput
  }

  export type ArtistMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ArtistMessageWhereInput | ArtistMessageWhereInput[]
    OR?: ArtistMessageWhereInput[]
    NOT?: ArtistMessageWhereInput | ArtistMessageWhereInput[]
    fandomId?: StringFilter<"ArtistMessage"> | string
    artistId?: StringFilter<"ArtistMessage"> | string
    title?: StringFilter<"ArtistMessage"> | string
    body?: StringFilter<"ArtistMessage"> | string
    sentAt?: DateTimeFilter<"ArtistMessage"> | Date | string
    fandom?: XOR<FandomRelationFilter, FandomWhereInput>
    artist?: XOR<ArtistRelationFilter, ArtistWhereInput>
    recipients?: MessageRecipientListRelationFilter
  }, "id">

  export type ArtistMessageOrderByWithAggregationInput = {
    id?: SortOrder
    fandomId?: SortOrder
    artistId?: SortOrder
    title?: SortOrder
    body?: SortOrder
    sentAt?: SortOrder
    _count?: ArtistMessageCountOrderByAggregateInput
    _max?: ArtistMessageMaxOrderByAggregateInput
    _min?: ArtistMessageMinOrderByAggregateInput
  }

  export type ArtistMessageScalarWhereWithAggregatesInput = {
    AND?: ArtistMessageScalarWhereWithAggregatesInput | ArtistMessageScalarWhereWithAggregatesInput[]
    OR?: ArtistMessageScalarWhereWithAggregatesInput[]
    NOT?: ArtistMessageScalarWhereWithAggregatesInput | ArtistMessageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ArtistMessage"> | string
    fandomId?: StringWithAggregatesFilter<"ArtistMessage"> | string
    artistId?: StringWithAggregatesFilter<"ArtistMessage"> | string
    title?: StringWithAggregatesFilter<"ArtistMessage"> | string
    body?: StringWithAggregatesFilter<"ArtistMessage"> | string
    sentAt?: DateTimeWithAggregatesFilter<"ArtistMessage"> | Date | string
  }

  export type MembershipPlanWhereInput = {
    AND?: MembershipPlanWhereInput | MembershipPlanWhereInput[]
    OR?: MembershipPlanWhereInput[]
    NOT?: MembershipPlanWhereInput | MembershipPlanWhereInput[]
    id?: StringFilter<"MembershipPlan"> | string
    fandomId?: StringFilter<"MembershipPlan"> | string
    name?: StringFilter<"MembershipPlan"> | string
    priceKRW?: IntFilter<"MembershipPlan"> | number
    billingCycle?: StringFilter<"MembershipPlan"> | string
    createdAt?: DateTimeFilter<"MembershipPlan"> | Date | string
    updatedAt?: DateTimeFilter<"MembershipPlan"> | Date | string
    fandom?: XOR<FandomRelationFilter, FandomWhereInput>
    subscriptions?: SubscriptionListRelationFilter
  }

  export type MembershipPlanOrderByWithRelationInput = {
    id?: SortOrder
    fandomId?: SortOrder
    name?: SortOrder
    priceKRW?: SortOrder
    billingCycle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    fandom?: FandomOrderByWithRelationInput
    subscriptions?: SubscriptionOrderByRelationAggregateInput
  }

  export type MembershipPlanWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MembershipPlanWhereInput | MembershipPlanWhereInput[]
    OR?: MembershipPlanWhereInput[]
    NOT?: MembershipPlanWhereInput | MembershipPlanWhereInput[]
    fandomId?: StringFilter<"MembershipPlan"> | string
    name?: StringFilter<"MembershipPlan"> | string
    priceKRW?: IntFilter<"MembershipPlan"> | number
    billingCycle?: StringFilter<"MembershipPlan"> | string
    createdAt?: DateTimeFilter<"MembershipPlan"> | Date | string
    updatedAt?: DateTimeFilter<"MembershipPlan"> | Date | string
    fandom?: XOR<FandomRelationFilter, FandomWhereInput>
    subscriptions?: SubscriptionListRelationFilter
  }, "id">

  export type MembershipPlanOrderByWithAggregationInput = {
    id?: SortOrder
    fandomId?: SortOrder
    name?: SortOrder
    priceKRW?: SortOrder
    billingCycle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MembershipPlanCountOrderByAggregateInput
    _avg?: MembershipPlanAvgOrderByAggregateInput
    _max?: MembershipPlanMaxOrderByAggregateInput
    _min?: MembershipPlanMinOrderByAggregateInput
    _sum?: MembershipPlanSumOrderByAggregateInput
  }

  export type MembershipPlanScalarWhereWithAggregatesInput = {
    AND?: MembershipPlanScalarWhereWithAggregatesInput | MembershipPlanScalarWhereWithAggregatesInput[]
    OR?: MembershipPlanScalarWhereWithAggregatesInput[]
    NOT?: MembershipPlanScalarWhereWithAggregatesInput | MembershipPlanScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MembershipPlan"> | string
    fandomId?: StringWithAggregatesFilter<"MembershipPlan"> | string
    name?: StringWithAggregatesFilter<"MembershipPlan"> | string
    priceKRW?: IntWithAggregatesFilter<"MembershipPlan"> | number
    billingCycle?: StringWithAggregatesFilter<"MembershipPlan"> | string
    createdAt?: DateTimeWithAggregatesFilter<"MembershipPlan"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MembershipPlan"> | Date | string
  }

  export type SubscriptionWhereInput = {
    AND?: SubscriptionWhereInput | SubscriptionWhereInput[]
    OR?: SubscriptionWhereInput[]
    NOT?: SubscriptionWhereInput | SubscriptionWhereInput[]
    id?: StringFilter<"Subscription"> | string
    userId?: StringFilter<"Subscription"> | string
    membershipPlanId?: StringFilter<"Subscription"> | string
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    startedAt?: DateTimeFilter<"Subscription"> | Date | string
    endedAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
    user?: XOR<UserRelationFilter, UserWhereInput>
    membershipPlan?: XOR<MembershipPlanRelationFilter, MembershipPlanWhereInput>
    payments?: PaymentListRelationFilter
  }

  export type SubscriptionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    membershipPlanId?: SortOrder
    status?: SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    membershipPlan?: MembershipPlanOrderByWithRelationInput
    payments?: PaymentOrderByRelationAggregateInput
  }

  export type SubscriptionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SubscriptionWhereInput | SubscriptionWhereInput[]
    OR?: SubscriptionWhereInput[]
    NOT?: SubscriptionWhereInput | SubscriptionWhereInput[]
    userId?: StringFilter<"Subscription"> | string
    membershipPlanId?: StringFilter<"Subscription"> | string
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    startedAt?: DateTimeFilter<"Subscription"> | Date | string
    endedAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
    user?: XOR<UserRelationFilter, UserWhereInput>
    membershipPlan?: XOR<MembershipPlanRelationFilter, MembershipPlanWhereInput>
    payments?: PaymentListRelationFilter
  }, "id">

  export type SubscriptionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    membershipPlanId?: SortOrder
    status?: SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrderInput | SortOrder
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
    id?: StringWithAggregatesFilter<"Subscription"> | string
    userId?: StringWithAggregatesFilter<"Subscription"> | string
    membershipPlanId?: StringWithAggregatesFilter<"Subscription"> | string
    status?: EnumSubscriptionStatusWithAggregatesFilter<"Subscription"> | $Enums.SubscriptionStatus
    startedAt?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
    endedAt?: DateTimeNullableWithAggregatesFilter<"Subscription"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Subscription"> | Date | string
  }

  export type PaymentWhereInput = {
    AND?: PaymentWhereInput | PaymentWhereInput[]
    OR?: PaymentWhereInput[]
    NOT?: PaymentWhereInput | PaymentWhereInput[]
    id?: StringFilter<"Payment"> | string
    userId?: StringFilter<"Payment"> | string
    subscriptionId?: StringFilter<"Payment"> | string
    amountKRW?: IntFilter<"Payment"> | number
    provider?: StringFilter<"Payment"> | string
    status?: EnumPaymentStatusFilter<"Payment"> | $Enums.PaymentStatus
    paidAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
    user?: XOR<UserRelationFilter, UserWhereInput>
    subscription?: XOR<SubscriptionRelationFilter, SubscriptionWhereInput>
  }

  export type PaymentOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    subscriptionId?: SortOrder
    amountKRW?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    paidAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    subscription?: SubscriptionOrderByWithRelationInput
  }

  export type PaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PaymentWhereInput | PaymentWhereInput[]
    OR?: PaymentWhereInput[]
    NOT?: PaymentWhereInput | PaymentWhereInput[]
    userId?: StringFilter<"Payment"> | string
    subscriptionId?: StringFilter<"Payment"> | string
    amountKRW?: IntFilter<"Payment"> | number
    provider?: StringFilter<"Payment"> | string
    status?: EnumPaymentStatusFilter<"Payment"> | $Enums.PaymentStatus
    paidAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
    user?: XOR<UserRelationFilter, UserWhereInput>
    subscription?: XOR<SubscriptionRelationFilter, SubscriptionWhereInput>
  }, "id">

  export type PaymentOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    subscriptionId?: SortOrder
    amountKRW?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    paidAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PaymentCountOrderByAggregateInput
    _avg?: PaymentAvgOrderByAggregateInput
    _max?: PaymentMaxOrderByAggregateInput
    _min?: PaymentMinOrderByAggregateInput
    _sum?: PaymentSumOrderByAggregateInput
  }

  export type PaymentScalarWhereWithAggregatesInput = {
    AND?: PaymentScalarWhereWithAggregatesInput | PaymentScalarWhereWithAggregatesInput[]
    OR?: PaymentScalarWhereWithAggregatesInput[]
    NOT?: PaymentScalarWhereWithAggregatesInput | PaymentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Payment"> | string
    userId?: StringWithAggregatesFilter<"Payment"> | string
    subscriptionId?: StringWithAggregatesFilter<"Payment"> | string
    amountKRW?: IntWithAggregatesFilter<"Payment"> | number
    provider?: StringWithAggregatesFilter<"Payment"> | string
    status?: EnumPaymentStatusWithAggregatesFilter<"Payment"> | $Enums.PaymentStatus
    paidAt?: DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Payment"> | Date | string
  }

  export type ReportWhereInput = {
    AND?: ReportWhereInput | ReportWhereInput[]
    OR?: ReportWhereInput[]
    NOT?: ReportWhereInput | ReportWhereInput[]
    id?: StringFilter<"Report"> | string
    reporterUserId?: StringFilter<"Report"> | string
    targetType?: EnumReportTargetTypeFilter<"Report"> | $Enums.ReportTargetType
    targetId?: StringFilter<"Report"> | string
    reason?: StringFilter<"Report"> | string
    status?: EnumReportStatusFilter<"Report"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"Report"> | Date | string
    reporter?: XOR<UserRelationFilter, UserWhereInput>
    actions?: ModerationActionListRelationFilter
  }

  export type ReportOrderByWithRelationInput = {
    id?: SortOrder
    reporterUserId?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    reporter?: UserOrderByWithRelationInput
    actions?: ModerationActionOrderByRelationAggregateInput
  }

  export type ReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ReportWhereInput | ReportWhereInput[]
    OR?: ReportWhereInput[]
    NOT?: ReportWhereInput | ReportWhereInput[]
    reporterUserId?: StringFilter<"Report"> | string
    targetType?: EnumReportTargetTypeFilter<"Report"> | $Enums.ReportTargetType
    targetId?: StringFilter<"Report"> | string
    reason?: StringFilter<"Report"> | string
    status?: EnumReportStatusFilter<"Report"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"Report"> | Date | string
    reporter?: XOR<UserRelationFilter, UserWhereInput>
    actions?: ModerationActionListRelationFilter
  }, "id">

  export type ReportOrderByWithAggregationInput = {
    id?: SortOrder
    reporterUserId?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: ReportCountOrderByAggregateInput
    _max?: ReportMaxOrderByAggregateInput
    _min?: ReportMinOrderByAggregateInput
  }

  export type ReportScalarWhereWithAggregatesInput = {
    AND?: ReportScalarWhereWithAggregatesInput | ReportScalarWhereWithAggregatesInput[]
    OR?: ReportScalarWhereWithAggregatesInput[]
    NOT?: ReportScalarWhereWithAggregatesInput | ReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Report"> | string
    reporterUserId?: StringWithAggregatesFilter<"Report"> | string
    targetType?: EnumReportTargetTypeWithAggregatesFilter<"Report"> | $Enums.ReportTargetType
    targetId?: StringWithAggregatesFilter<"Report"> | string
    reason?: StringWithAggregatesFilter<"Report"> | string
    status?: EnumReportStatusWithAggregatesFilter<"Report"> | $Enums.ReportStatus
    createdAt?: DateTimeWithAggregatesFilter<"Report"> | Date | string
  }

  export type ModerationActionWhereInput = {
    AND?: ModerationActionWhereInput | ModerationActionWhereInput[]
    OR?: ModerationActionWhereInput[]
    NOT?: ModerationActionWhereInput | ModerationActionWhereInput[]
    id?: StringFilter<"ModerationAction"> | string
    reportId?: StringFilter<"ModerationAction"> | string
    adminUserId?: StringFilter<"ModerationAction"> | string
    actionType?: EnumModerationActionTypeFilter<"ModerationAction"> | $Enums.ModerationActionType
    note?: StringNullableFilter<"ModerationAction"> | string | null
    createdAt?: DateTimeFilter<"ModerationAction"> | Date | string
    report?: XOR<ReportRelationFilter, ReportWhereInput>
    adminUser?: XOR<UserRelationFilter, UserWhereInput>
  }

  export type ModerationActionOrderByWithRelationInput = {
    id?: SortOrder
    reportId?: SortOrder
    adminUserId?: SortOrder
    actionType?: SortOrder
    note?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    report?: ReportOrderByWithRelationInput
    adminUser?: UserOrderByWithRelationInput
  }

  export type ModerationActionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ModerationActionWhereInput | ModerationActionWhereInput[]
    OR?: ModerationActionWhereInput[]
    NOT?: ModerationActionWhereInput | ModerationActionWhereInput[]
    reportId?: StringFilter<"ModerationAction"> | string
    adminUserId?: StringFilter<"ModerationAction"> | string
    actionType?: EnumModerationActionTypeFilter<"ModerationAction"> | $Enums.ModerationActionType
    note?: StringNullableFilter<"ModerationAction"> | string | null
    createdAt?: DateTimeFilter<"ModerationAction"> | Date | string
    report?: XOR<ReportRelationFilter, ReportWhereInput>
    adminUser?: XOR<UserRelationFilter, UserWhereInput>
  }, "id">

  export type ModerationActionOrderByWithAggregationInput = {
    id?: SortOrder
    reportId?: SortOrder
    adminUserId?: SortOrder
    actionType?: SortOrder
    note?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ModerationActionCountOrderByAggregateInput
    _max?: ModerationActionMaxOrderByAggregateInput
    _min?: ModerationActionMinOrderByAggregateInput
  }

  export type ModerationActionScalarWhereWithAggregatesInput = {
    AND?: ModerationActionScalarWhereWithAggregatesInput | ModerationActionScalarWhereWithAggregatesInput[]
    OR?: ModerationActionScalarWhereWithAggregatesInput[]
    NOT?: ModerationActionScalarWhereWithAggregatesInput | ModerationActionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ModerationAction"> | string
    reportId?: StringWithAggregatesFilter<"ModerationAction"> | string
    adminUserId?: StringWithAggregatesFilter<"ModerationAction"> | string
    actionType?: EnumModerationActionTypeWithAggregatesFilter<"ModerationAction"> | $Enums.ModerationActionType
    note?: StringNullableWithAggregatesFilter<"ModerationAction"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ModerationAction"> | Date | string
  }

  export type ArtistSelectionWhereInput = {
    AND?: ArtistSelectionWhereInput | ArtistSelectionWhereInput[]
    OR?: ArtistSelectionWhereInput[]
    NOT?: ArtistSelectionWhereInput | ArtistSelectionWhereInput[]
    id?: StringFilter<"ArtistSelection"> | string
    userId?: StringFilter<"ArtistSelection"> | string
    artistId?: StringFilter<"ArtistSelection"> | string
    active?: BoolFilter<"ArtistSelection"> | boolean
    selectedAt?: DateTimeFilter<"ArtistSelection"> | Date | string
    endedAt?: DateTimeNullableFilter<"ArtistSelection"> | Date | string | null
    user?: XOR<UserRelationFilter, UserWhereInput>
    artist?: XOR<ArtistRelationFilter, ArtistWhereInput>
  }

  export type ArtistSelectionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    artistId?: SortOrder
    active?: SortOrder
    selectedAt?: SortOrder
    endedAt?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
    artist?: ArtistOrderByWithRelationInput
  }

  export type ArtistSelectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_artistId?: ArtistSelectionUserIdArtistIdCompoundUniqueInput
    AND?: ArtistSelectionWhereInput | ArtistSelectionWhereInput[]
    OR?: ArtistSelectionWhereInput[]
    NOT?: ArtistSelectionWhereInput | ArtistSelectionWhereInput[]
    userId?: StringFilter<"ArtistSelection"> | string
    artistId?: StringFilter<"ArtistSelection"> | string
    active?: BoolFilter<"ArtistSelection"> | boolean
    selectedAt?: DateTimeFilter<"ArtistSelection"> | Date | string
    endedAt?: DateTimeNullableFilter<"ArtistSelection"> | Date | string | null
    user?: XOR<UserRelationFilter, UserWhereInput>
    artist?: XOR<ArtistRelationFilter, ArtistWhereInput>
  }, "id" | "userId_artistId">

  export type ArtistSelectionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    artistId?: SortOrder
    active?: SortOrder
    selectedAt?: SortOrder
    endedAt?: SortOrderInput | SortOrder
    _count?: ArtistSelectionCountOrderByAggregateInput
    _max?: ArtistSelectionMaxOrderByAggregateInput
    _min?: ArtistSelectionMinOrderByAggregateInput
  }

  export type ArtistSelectionScalarWhereWithAggregatesInput = {
    AND?: ArtistSelectionScalarWhereWithAggregatesInput | ArtistSelectionScalarWhereWithAggregatesInput[]
    OR?: ArtistSelectionScalarWhereWithAggregatesInput[]
    NOT?: ArtistSelectionScalarWhereWithAggregatesInput | ArtistSelectionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ArtistSelection"> | string
    userId?: StringWithAggregatesFilter<"ArtistSelection"> | string
    artistId?: StringWithAggregatesFilter<"ArtistSelection"> | string
    active?: BoolWithAggregatesFilter<"ArtistSelection"> | boolean
    selectedAt?: DateTimeWithAggregatesFilter<"ArtistSelection"> | Date | string
    endedAt?: DateTimeNullableWithAggregatesFilter<"ArtistSelection"> | Date | string | null
  }

  export type MessageRecipientWhereInput = {
    AND?: MessageRecipientWhereInput | MessageRecipientWhereInput[]
    OR?: MessageRecipientWhereInput[]
    NOT?: MessageRecipientWhereInput | MessageRecipientWhereInput[]
    id?: StringFilter<"MessageRecipient"> | string
    messageId?: StringFilter<"MessageRecipient"> | string
    userId?: StringFilter<"MessageRecipient"> | string
    deliveredAt?: DateTimeFilter<"MessageRecipient"> | Date | string
    readAt?: DateTimeNullableFilter<"MessageRecipient"> | Date | string | null
    message?: XOR<ArtistMessageRelationFilter, ArtistMessageWhereInput>
    user?: XOR<UserRelationFilter, UserWhereInput>
  }

  export type MessageRecipientOrderByWithRelationInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrderInput | SortOrder
    message?: ArtistMessageOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
  }

  export type MessageRecipientWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    messageId_userId?: MessageRecipientMessageIdUserIdCompoundUniqueInput
    AND?: MessageRecipientWhereInput | MessageRecipientWhereInput[]
    OR?: MessageRecipientWhereInput[]
    NOT?: MessageRecipientWhereInput | MessageRecipientWhereInput[]
    messageId?: StringFilter<"MessageRecipient"> | string
    userId?: StringFilter<"MessageRecipient"> | string
    deliveredAt?: DateTimeFilter<"MessageRecipient"> | Date | string
    readAt?: DateTimeNullableFilter<"MessageRecipient"> | Date | string | null
    message?: XOR<ArtistMessageRelationFilter, ArtistMessageWhereInput>
    user?: XOR<UserRelationFilter, UserWhereInput>
  }, "id" | "messageId_userId">

  export type MessageRecipientOrderByWithAggregationInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrderInput | SortOrder
    _count?: MessageRecipientCountOrderByAggregateInput
    _max?: MessageRecipientMaxOrderByAggregateInput
    _min?: MessageRecipientMinOrderByAggregateInput
  }

  export type MessageRecipientScalarWhereWithAggregatesInput = {
    AND?: MessageRecipientScalarWhereWithAggregatesInput | MessageRecipientScalarWhereWithAggregatesInput[]
    OR?: MessageRecipientScalarWhereWithAggregatesInput[]
    NOT?: MessageRecipientScalarWhereWithAggregatesInput | MessageRecipientScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MessageRecipient"> | string
    messageId?: StringWithAggregatesFilter<"MessageRecipient"> | string
    userId?: StringWithAggregatesFilter<"MessageRecipient"> | string
    deliveredAt?: DateTimeWithAggregatesFilter<"MessageRecipient"> | Date | string
    readAt?: DateTimeNullableWithAggregatesFilter<"MessageRecipient"> | Date | string | null
  }

  export type FandomCreateInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    artists?: ArtistCreateNestedManyWithoutFandomInput
    plans?: MembershipPlanCreateNestedManyWithoutFandomInput
    posts?: CommunityPostCreateNestedManyWithoutFandomInput
    messages?: ArtistMessageCreateNestedManyWithoutFandomInput
  }

  export type FandomUncheckedCreateInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    artists?: ArtistUncheckedCreateNestedManyWithoutFandomInput
    plans?: MembershipPlanUncheckedCreateNestedManyWithoutFandomInput
    posts?: CommunityPostUncheckedCreateNestedManyWithoutFandomInput
    messages?: ArtistMessageUncheckedCreateNestedManyWithoutFandomInput
  }

  export type FandomUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artists?: ArtistUpdateManyWithoutFandomNestedInput
    plans?: MembershipPlanUpdateManyWithoutFandomNestedInput
    posts?: CommunityPostUpdateManyWithoutFandomNestedInput
    messages?: ArtistMessageUpdateManyWithoutFandomNestedInput
  }

  export type FandomUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artists?: ArtistUncheckedUpdateManyWithoutFandomNestedInput
    plans?: MembershipPlanUncheckedUpdateManyWithoutFandomNestedInput
    posts?: CommunityPostUncheckedUpdateManyWithoutFandomNestedInput
    messages?: ArtistMessageUncheckedUpdateManyWithoutFandomNestedInput
  }

  export type FandomCreateManyInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FandomUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FandomUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionCreateNestedManyWithoutUserInput
    payments?: PaymentCreateNestedManyWithoutUserInput
    reports?: ReportCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostUncheckedCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutUserInput
    payments?: PaymentUncheckedCreateNestedManyWithoutUserInput
    reports?: ReportUncheckedCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionUncheckedCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutUserNestedInput
    payments?: PaymentUpdateManyWithoutUserNestedInput
    reports?: ReportUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutUserNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutUserNestedInput
    reports?: ReportUncheckedUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtistCreateInput = {
    id?: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    fandom: FandomCreateNestedOneWithoutArtistsInput
    messages?: ArtistMessageCreateNestedManyWithoutArtistInput
    selectedByUsers?: ArtistSelectionCreateNestedManyWithoutArtistInput
  }

  export type ArtistUncheckedCreateInput = {
    id?: string
    fandomId: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: ArtistMessageUncheckedCreateNestedManyWithoutArtistInput
    selectedByUsers?: ArtistSelectionUncheckedCreateNestedManyWithoutArtistInput
  }

  export type ArtistUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutArtistsNestedInput
    messages?: ArtistMessageUpdateManyWithoutArtistNestedInput
    selectedByUsers?: ArtistSelectionUpdateManyWithoutArtistNestedInput
  }

  export type ArtistUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: ArtistMessageUncheckedUpdateManyWithoutArtistNestedInput
    selectedByUsers?: ArtistSelectionUncheckedUpdateManyWithoutArtistNestedInput
  }

  export type ArtistCreateManyInput = {
    id?: string
    fandomId: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArtistUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtistUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityPostCreateInput = {
    id?: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    fandom: FandomCreateNestedOneWithoutPostsInput
    author: UserCreateNestedOneWithoutPostsInput
    comments?: CommunityCommentCreateNestedManyWithoutPostInput
  }

  export type CommunityPostUncheckedCreateInput = {
    id?: string
    fandomId: string
    authorUserId: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutPostInput
  }

  export type CommunityPostUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutPostsNestedInput
    author?: UserUpdateOneRequiredWithoutPostsNestedInput
    comments?: CommunityCommentUpdateManyWithoutPostNestedInput
  }

  export type CommunityPostUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    comments?: CommunityCommentUncheckedUpdateManyWithoutPostNestedInput
  }

  export type CommunityPostCreateManyInput = {
    id?: string
    fandomId: string
    authorUserId: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommunityPostUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityPostUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityCommentCreateInput = {
    id?: string
    body: string
    createdAt?: Date | string
    post: CommunityPostCreateNestedOneWithoutCommentsInput
    author: UserCreateNestedOneWithoutCommentsInput
  }

  export type CommunityCommentUncheckedCreateInput = {
    id?: string
    postId: string
    authorUserId: string
    body: string
    createdAt?: Date | string
  }

  export type CommunityCommentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: CommunityPostUpdateOneRequiredWithoutCommentsNestedInput
    author?: UserUpdateOneRequiredWithoutCommentsNestedInput
  }

  export type CommunityCommentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityCommentCreateManyInput = {
    id?: string
    postId: string
    authorUserId: string
    body: string
    createdAt?: Date | string
  }

  export type CommunityCommentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityCommentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtistMessageCreateInput = {
    id?: string
    title: string
    body: string
    sentAt?: Date | string
    fandom: FandomCreateNestedOneWithoutMessagesInput
    artist: ArtistCreateNestedOneWithoutMessagesInput
    recipients?: MessageRecipientCreateNestedManyWithoutMessageInput
  }

  export type ArtistMessageUncheckedCreateInput = {
    id?: string
    fandomId: string
    artistId: string
    title: string
    body: string
    sentAt?: Date | string
    recipients?: MessageRecipientUncheckedCreateNestedManyWithoutMessageInput
  }

  export type ArtistMessageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutMessagesNestedInput
    artist?: ArtistUpdateOneRequiredWithoutMessagesNestedInput
    recipients?: MessageRecipientUpdateManyWithoutMessageNestedInput
  }

  export type ArtistMessageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recipients?: MessageRecipientUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type ArtistMessageCreateManyInput = {
    id?: string
    fandomId: string
    artistId: string
    title: string
    body: string
    sentAt?: Date | string
  }

  export type ArtistMessageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtistMessageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MembershipPlanCreateInput = {
    id?: string
    name: string
    priceKRW: number
    billingCycle?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    fandom: FandomCreateNestedOneWithoutPlansInput
    subscriptions?: SubscriptionCreateNestedManyWithoutMembershipPlanInput
  }

  export type MembershipPlanUncheckedCreateInput = {
    id?: string
    fandomId: string
    name: string
    priceKRW: number
    billingCycle?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutMembershipPlanInput
  }

  export type MembershipPlanUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutPlansNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutMembershipPlanNestedInput
  }

  export type MembershipPlanUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutMembershipPlanNestedInput
  }

  export type MembershipPlanCreateManyInput = {
    id?: string
    fandomId: string
    name: string
    priceKRW: number
    billingCycle?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MembershipPlanUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MembershipPlanUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionCreateInput = {
    id?: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutSubscriptionsInput
    membershipPlan: MembershipPlanCreateNestedOneWithoutSubscriptionsInput
    payments?: PaymentCreateNestedManyWithoutSubscriptionInput
  }

  export type SubscriptionUncheckedCreateInput = {
    id?: string
    userId: string
    membershipPlanId: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: PaymentUncheckedCreateNestedManyWithoutSubscriptionInput
  }

  export type SubscriptionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSubscriptionsNestedInput
    membershipPlan?: MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput
    payments?: PaymentUpdateManyWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    membershipPlanId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput
  }

  export type SubscriptionCreateManyInput = {
    id?: string
    userId: string
    membershipPlanId: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    membershipPlanId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentCreateInput = {
    id?: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutPaymentsInput
    subscription: SubscriptionCreateNestedOneWithoutPaymentsInput
  }

  export type PaymentUncheckedCreateInput = {
    id?: string
    userId: string
    subscriptionId: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPaymentsNestedInput
    subscription?: SubscriptionUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type PaymentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    subscriptionId?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentCreateManyInput = {
    id?: string
    userId: string
    subscriptionId: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    subscriptionId?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportCreateInput = {
    id?: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    reporter: UserCreateNestedOneWithoutReportsInput
    actions?: ModerationActionCreateNestedManyWithoutReportInput
  }

  export type ReportUncheckedCreateInput = {
    id?: string
    reporterUserId: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    actions?: ModerationActionUncheckedCreateNestedManyWithoutReportInput
  }

  export type ReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reporter?: UserUpdateOneRequiredWithoutReportsNestedInput
    actions?: ModerationActionUpdateManyWithoutReportNestedInput
  }

  export type ReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    reporterUserId?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    actions?: ModerationActionUncheckedUpdateManyWithoutReportNestedInput
  }

  export type ReportCreateManyInput = {
    id?: string
    reporterUserId: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type ReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    reporterUserId?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModerationActionCreateInput = {
    id?: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
    report: ReportCreateNestedOneWithoutActionsInput
    adminUser: UserCreateNestedOneWithoutModerationActionsInput
  }

  export type ModerationActionUncheckedCreateInput = {
    id?: string
    reportId: string
    adminUserId: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
  }

  export type ModerationActionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    report?: ReportUpdateOneRequiredWithoutActionsNestedInput
    adminUser?: UserUpdateOneRequiredWithoutModerationActionsNestedInput
  }

  export type ModerationActionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    adminUserId?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModerationActionCreateManyInput = {
    id?: string
    reportId: string
    adminUserId: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
  }

  export type ModerationActionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModerationActionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    adminUserId?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtistSelectionCreateInput = {
    id?: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
    user: UserCreateNestedOneWithoutArtistSelectionsInput
    artist: ArtistCreateNestedOneWithoutSelectedByUsersInput
  }

  export type ArtistSelectionUncheckedCreateInput = {
    id?: string
    userId: string
    artistId: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
  }

  export type ArtistSelectionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutArtistSelectionsNestedInput
    artist?: ArtistUpdateOneRequiredWithoutSelectedByUsersNestedInput
  }

  export type ArtistSelectionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ArtistSelectionCreateManyInput = {
    id?: string
    userId: string
    artistId: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
  }

  export type ArtistSelectionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ArtistSelectionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MessageRecipientCreateInput = {
    id?: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
    message: ArtistMessageCreateNestedOneWithoutRecipientsInput
    user: UserCreateNestedOneWithoutMessageRecipientsInput
  }

  export type MessageRecipientUncheckedCreateInput = {
    id?: string
    messageId: string
    userId: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
  }

  export type MessageRecipientUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    message?: ArtistMessageUpdateOneRequiredWithoutRecipientsNestedInput
    user?: UserUpdateOneRequiredWithoutMessageRecipientsNestedInput
  }

  export type MessageRecipientUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MessageRecipientCreateManyInput = {
    id?: string
    messageId: string
    userId: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
  }

  export type MessageRecipientUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MessageRecipientUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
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

  export type ArtistListRelationFilter = {
    every?: ArtistWhereInput
    some?: ArtistWhereInput
    none?: ArtistWhereInput
  }

  export type MembershipPlanListRelationFilter = {
    every?: MembershipPlanWhereInput
    some?: MembershipPlanWhereInput
    none?: MembershipPlanWhereInput
  }

  export type CommunityPostListRelationFilter = {
    every?: CommunityPostWhereInput
    some?: CommunityPostWhereInput
    none?: CommunityPostWhereInput
  }

  export type ArtistMessageListRelationFilter = {
    every?: ArtistMessageWhereInput
    some?: ArtistMessageWhereInput
    none?: ArtistMessageWhereInput
  }

  export type ArtistOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MembershipPlanOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CommunityPostOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArtistMessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FandomCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    locale?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FandomMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    locale?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FandomMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    locale?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type CommunityCommentListRelationFilter = {
    every?: CommunityCommentWhereInput
    some?: CommunityCommentWhereInput
    none?: CommunityCommentWhereInput
  }

  export type SubscriptionListRelationFilter = {
    every?: SubscriptionWhereInput
    some?: SubscriptionWhereInput
    none?: SubscriptionWhereInput
  }

  export type PaymentListRelationFilter = {
    every?: PaymentWhereInput
    some?: PaymentWhereInput
    none?: PaymentWhereInput
  }

  export type ReportListRelationFilter = {
    every?: ReportWhereInput
    some?: ReportWhereInput
    none?: ReportWhereInput
  }

  export type ModerationActionListRelationFilter = {
    every?: ModerationActionWhereInput
    some?: ModerationActionWhereInput
    none?: ModerationActionWhereInput
  }

  export type ArtistSelectionListRelationFilter = {
    every?: ArtistSelectionWhereInput
    some?: ArtistSelectionWhereInput
    none?: ArtistSelectionWhereInput
  }

  export type MessageRecipientListRelationFilter = {
    every?: MessageRecipientWhereInput
    some?: MessageRecipientWhereInput
    none?: MessageRecipientWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CommunityCommentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SubscriptionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PaymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ReportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ModerationActionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArtistSelectionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MessageRecipientOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nickname?: SortOrder
    countryCode?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nickname?: SortOrder
    countryCode?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    nickname?: SortOrder
    countryCode?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type FandomRelationFilter = {
    is?: FandomWhereInput
    isNot?: FandomWhereInput
  }

  export type ArtistCountOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    displayName?: SortOrder
    profileImageUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArtistMaxOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    displayName?: SortOrder
    profileImageUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ArtistMinOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    displayName?: SortOrder
    profileImageUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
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

  export type UserRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type CommunityPostCountOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    mediaUrls?: SortOrder
    likeCount?: SortOrder
    commentCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommunityPostAvgOrderByAggregateInput = {
    likeCount?: SortOrder
    commentCount?: SortOrder
  }

  export type CommunityPostMaxOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    likeCount?: SortOrder
    commentCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommunityPostMinOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    likeCount?: SortOrder
    commentCount?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CommunityPostSumOrderByAggregateInput = {
    likeCount?: SortOrder
    commentCount?: SortOrder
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

  export type CommunityPostRelationFilter = {
    is?: CommunityPostWhereInput
    isNot?: CommunityPostWhereInput
  }

  export type CommunityCommentCountOrderByAggregateInput = {
    id?: SortOrder
    postId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    createdAt?: SortOrder
  }

  export type CommunityCommentMaxOrderByAggregateInput = {
    id?: SortOrder
    postId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    createdAt?: SortOrder
  }

  export type CommunityCommentMinOrderByAggregateInput = {
    id?: SortOrder
    postId?: SortOrder
    authorUserId?: SortOrder
    body?: SortOrder
    createdAt?: SortOrder
  }

  export type ArtistRelationFilter = {
    is?: ArtistWhereInput
    isNot?: ArtistWhereInput
  }

  export type ArtistMessageCountOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    artistId?: SortOrder
    title?: SortOrder
    body?: SortOrder
    sentAt?: SortOrder
  }

  export type ArtistMessageMaxOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    artistId?: SortOrder
    title?: SortOrder
    body?: SortOrder
    sentAt?: SortOrder
  }

  export type ArtistMessageMinOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    artistId?: SortOrder
    title?: SortOrder
    body?: SortOrder
    sentAt?: SortOrder
  }

  export type MembershipPlanCountOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    name?: SortOrder
    priceKRW?: SortOrder
    billingCycle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MembershipPlanAvgOrderByAggregateInput = {
    priceKRW?: SortOrder
  }

  export type MembershipPlanMaxOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    name?: SortOrder
    priceKRW?: SortOrder
    billingCycle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MembershipPlanMinOrderByAggregateInput = {
    id?: SortOrder
    fandomId?: SortOrder
    name?: SortOrder
    priceKRW?: SortOrder
    billingCycle?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MembershipPlanSumOrderByAggregateInput = {
    priceKRW?: SortOrder
  }

  export type EnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus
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

  export type MembershipPlanRelationFilter = {
    is?: MembershipPlanWhereInput
    isNot?: MembershipPlanWhereInput
  }

  export type SubscriptionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    membershipPlanId?: SortOrder
    status?: SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubscriptionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    membershipPlanId?: SortOrder
    status?: SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SubscriptionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    membershipPlanId?: SortOrder
    status?: SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type EnumPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | EnumPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentStatusFilter<$PrismaModel> | $Enums.PaymentStatus
  }

  export type SubscriptionRelationFilter = {
    is?: SubscriptionWhereInput
    isNot?: SubscriptionWhereInput
  }

  export type PaymentCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    subscriptionId?: SortOrder
    amountKRW?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentAvgOrderByAggregateInput = {
    amountKRW?: SortOrder
  }

  export type PaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    subscriptionId?: SortOrder
    amountKRW?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    subscriptionId?: SortOrder
    amountKRW?: SortOrder
    provider?: SortOrder
    status?: SortOrder
    paidAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentSumOrderByAggregateInput = {
    amountKRW?: SortOrder
  }

  export type EnumPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | EnumPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentStatusFilter<$PrismaModel>
    _max?: NestedEnumPaymentStatusFilter<$PrismaModel>
  }

  export type EnumReportTargetTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportTargetType | EnumReportTargetTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ReportTargetType[] | ListEnumReportTargetTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportTargetType[] | ListEnumReportTargetTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumReportTargetTypeFilter<$PrismaModel> | $Enums.ReportTargetType
  }

  export type EnumReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusFilter<$PrismaModel> | $Enums.ReportStatus
  }

  export type ReportCountOrderByAggregateInput = {
    id?: SortOrder
    reporterUserId?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type ReportMaxOrderByAggregateInput = {
    id?: SortOrder
    reporterUserId?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type ReportMinOrderByAggregateInput = {
    id?: SortOrder
    reporterUserId?: SortOrder
    targetType?: SortOrder
    targetId?: SortOrder
    reason?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumReportTargetTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportTargetType | EnumReportTargetTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ReportTargetType[] | ListEnumReportTargetTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportTargetType[] | ListEnumReportTargetTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumReportTargetTypeWithAggregatesFilter<$PrismaModel> | $Enums.ReportTargetType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportTargetTypeFilter<$PrismaModel>
    _max?: NestedEnumReportTargetTypeFilter<$PrismaModel>
  }

  export type EnumReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusFilter<$PrismaModel>
    _max?: NestedEnumReportStatusFilter<$PrismaModel>
  }

  export type EnumModerationActionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ModerationActionType | EnumModerationActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ModerationActionType[] | ListEnumModerationActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ModerationActionType[] | ListEnumModerationActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumModerationActionTypeFilter<$PrismaModel> | $Enums.ModerationActionType
  }

  export type ReportRelationFilter = {
    is?: ReportWhereInput
    isNot?: ReportWhereInput
  }

  export type ModerationActionCountOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    adminUserId?: SortOrder
    actionType?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type ModerationActionMaxOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    adminUserId?: SortOrder
    actionType?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type ModerationActionMinOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    adminUserId?: SortOrder
    actionType?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumModerationActionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ModerationActionType | EnumModerationActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ModerationActionType[] | ListEnumModerationActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ModerationActionType[] | ListEnumModerationActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumModerationActionTypeWithAggregatesFilter<$PrismaModel> | $Enums.ModerationActionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumModerationActionTypeFilter<$PrismaModel>
    _max?: NestedEnumModerationActionTypeFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type ArtistSelectionUserIdArtistIdCompoundUniqueInput = {
    userId: string
    artistId: string
  }

  export type ArtistSelectionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    artistId?: SortOrder
    active?: SortOrder
    selectedAt?: SortOrder
    endedAt?: SortOrder
  }

  export type ArtistSelectionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    artistId?: SortOrder
    active?: SortOrder
    selectedAt?: SortOrder
    endedAt?: SortOrder
  }

  export type ArtistSelectionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    artistId?: SortOrder
    active?: SortOrder
    selectedAt?: SortOrder
    endedAt?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ArtistMessageRelationFilter = {
    is?: ArtistMessageWhereInput
    isNot?: ArtistMessageWhereInput
  }

  export type MessageRecipientMessageIdUserIdCompoundUniqueInput = {
    messageId: string
    userId: string
  }

  export type MessageRecipientCountOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
  }

  export type MessageRecipientMaxOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
  }

  export type MessageRecipientMinOrderByAggregateInput = {
    id?: SortOrder
    messageId?: SortOrder
    userId?: SortOrder
    deliveredAt?: SortOrder
    readAt?: SortOrder
  }

  export type ArtistCreateNestedManyWithoutFandomInput = {
    create?: XOR<ArtistCreateWithoutFandomInput, ArtistUncheckedCreateWithoutFandomInput> | ArtistCreateWithoutFandomInput[] | ArtistUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: ArtistCreateOrConnectWithoutFandomInput | ArtistCreateOrConnectWithoutFandomInput[]
    createMany?: ArtistCreateManyFandomInputEnvelope
    connect?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
  }

  export type MembershipPlanCreateNestedManyWithoutFandomInput = {
    create?: XOR<MembershipPlanCreateWithoutFandomInput, MembershipPlanUncheckedCreateWithoutFandomInput> | MembershipPlanCreateWithoutFandomInput[] | MembershipPlanUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: MembershipPlanCreateOrConnectWithoutFandomInput | MembershipPlanCreateOrConnectWithoutFandomInput[]
    createMany?: MembershipPlanCreateManyFandomInputEnvelope
    connect?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
  }

  export type CommunityPostCreateNestedManyWithoutFandomInput = {
    create?: XOR<CommunityPostCreateWithoutFandomInput, CommunityPostUncheckedCreateWithoutFandomInput> | CommunityPostCreateWithoutFandomInput[] | CommunityPostUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: CommunityPostCreateOrConnectWithoutFandomInput | CommunityPostCreateOrConnectWithoutFandomInput[]
    createMany?: CommunityPostCreateManyFandomInputEnvelope
    connect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
  }

  export type ArtistMessageCreateNestedManyWithoutFandomInput = {
    create?: XOR<ArtistMessageCreateWithoutFandomInput, ArtistMessageUncheckedCreateWithoutFandomInput> | ArtistMessageCreateWithoutFandomInput[] | ArtistMessageUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutFandomInput | ArtistMessageCreateOrConnectWithoutFandomInput[]
    createMany?: ArtistMessageCreateManyFandomInputEnvelope
    connect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
  }

  export type ArtistUncheckedCreateNestedManyWithoutFandomInput = {
    create?: XOR<ArtistCreateWithoutFandomInput, ArtistUncheckedCreateWithoutFandomInput> | ArtistCreateWithoutFandomInput[] | ArtistUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: ArtistCreateOrConnectWithoutFandomInput | ArtistCreateOrConnectWithoutFandomInput[]
    createMany?: ArtistCreateManyFandomInputEnvelope
    connect?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
  }

  export type MembershipPlanUncheckedCreateNestedManyWithoutFandomInput = {
    create?: XOR<MembershipPlanCreateWithoutFandomInput, MembershipPlanUncheckedCreateWithoutFandomInput> | MembershipPlanCreateWithoutFandomInput[] | MembershipPlanUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: MembershipPlanCreateOrConnectWithoutFandomInput | MembershipPlanCreateOrConnectWithoutFandomInput[]
    createMany?: MembershipPlanCreateManyFandomInputEnvelope
    connect?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
  }

  export type CommunityPostUncheckedCreateNestedManyWithoutFandomInput = {
    create?: XOR<CommunityPostCreateWithoutFandomInput, CommunityPostUncheckedCreateWithoutFandomInput> | CommunityPostCreateWithoutFandomInput[] | CommunityPostUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: CommunityPostCreateOrConnectWithoutFandomInput | CommunityPostCreateOrConnectWithoutFandomInput[]
    createMany?: CommunityPostCreateManyFandomInputEnvelope
    connect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
  }

  export type ArtistMessageUncheckedCreateNestedManyWithoutFandomInput = {
    create?: XOR<ArtistMessageCreateWithoutFandomInput, ArtistMessageUncheckedCreateWithoutFandomInput> | ArtistMessageCreateWithoutFandomInput[] | ArtistMessageUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutFandomInput | ArtistMessageCreateOrConnectWithoutFandomInput[]
    createMany?: ArtistMessageCreateManyFandomInputEnvelope
    connect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ArtistUpdateManyWithoutFandomNestedInput = {
    create?: XOR<ArtistCreateWithoutFandomInput, ArtistUncheckedCreateWithoutFandomInput> | ArtistCreateWithoutFandomInput[] | ArtistUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: ArtistCreateOrConnectWithoutFandomInput | ArtistCreateOrConnectWithoutFandomInput[]
    upsert?: ArtistUpsertWithWhereUniqueWithoutFandomInput | ArtistUpsertWithWhereUniqueWithoutFandomInput[]
    createMany?: ArtistCreateManyFandomInputEnvelope
    set?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
    disconnect?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
    delete?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
    connect?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
    update?: ArtistUpdateWithWhereUniqueWithoutFandomInput | ArtistUpdateWithWhereUniqueWithoutFandomInput[]
    updateMany?: ArtistUpdateManyWithWhereWithoutFandomInput | ArtistUpdateManyWithWhereWithoutFandomInput[]
    deleteMany?: ArtistScalarWhereInput | ArtistScalarWhereInput[]
  }

  export type MembershipPlanUpdateManyWithoutFandomNestedInput = {
    create?: XOR<MembershipPlanCreateWithoutFandomInput, MembershipPlanUncheckedCreateWithoutFandomInput> | MembershipPlanCreateWithoutFandomInput[] | MembershipPlanUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: MembershipPlanCreateOrConnectWithoutFandomInput | MembershipPlanCreateOrConnectWithoutFandomInput[]
    upsert?: MembershipPlanUpsertWithWhereUniqueWithoutFandomInput | MembershipPlanUpsertWithWhereUniqueWithoutFandomInput[]
    createMany?: MembershipPlanCreateManyFandomInputEnvelope
    set?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
    disconnect?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
    delete?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
    connect?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
    update?: MembershipPlanUpdateWithWhereUniqueWithoutFandomInput | MembershipPlanUpdateWithWhereUniqueWithoutFandomInput[]
    updateMany?: MembershipPlanUpdateManyWithWhereWithoutFandomInput | MembershipPlanUpdateManyWithWhereWithoutFandomInput[]
    deleteMany?: MembershipPlanScalarWhereInput | MembershipPlanScalarWhereInput[]
  }

  export type CommunityPostUpdateManyWithoutFandomNestedInput = {
    create?: XOR<CommunityPostCreateWithoutFandomInput, CommunityPostUncheckedCreateWithoutFandomInput> | CommunityPostCreateWithoutFandomInput[] | CommunityPostUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: CommunityPostCreateOrConnectWithoutFandomInput | CommunityPostCreateOrConnectWithoutFandomInput[]
    upsert?: CommunityPostUpsertWithWhereUniqueWithoutFandomInput | CommunityPostUpsertWithWhereUniqueWithoutFandomInput[]
    createMany?: CommunityPostCreateManyFandomInputEnvelope
    set?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    disconnect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    delete?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    connect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    update?: CommunityPostUpdateWithWhereUniqueWithoutFandomInput | CommunityPostUpdateWithWhereUniqueWithoutFandomInput[]
    updateMany?: CommunityPostUpdateManyWithWhereWithoutFandomInput | CommunityPostUpdateManyWithWhereWithoutFandomInput[]
    deleteMany?: CommunityPostScalarWhereInput | CommunityPostScalarWhereInput[]
  }

  export type ArtistMessageUpdateManyWithoutFandomNestedInput = {
    create?: XOR<ArtistMessageCreateWithoutFandomInput, ArtistMessageUncheckedCreateWithoutFandomInput> | ArtistMessageCreateWithoutFandomInput[] | ArtistMessageUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutFandomInput | ArtistMessageCreateOrConnectWithoutFandomInput[]
    upsert?: ArtistMessageUpsertWithWhereUniqueWithoutFandomInput | ArtistMessageUpsertWithWhereUniqueWithoutFandomInput[]
    createMany?: ArtistMessageCreateManyFandomInputEnvelope
    set?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    disconnect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    delete?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    connect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    update?: ArtistMessageUpdateWithWhereUniqueWithoutFandomInput | ArtistMessageUpdateWithWhereUniqueWithoutFandomInput[]
    updateMany?: ArtistMessageUpdateManyWithWhereWithoutFandomInput | ArtistMessageUpdateManyWithWhereWithoutFandomInput[]
    deleteMany?: ArtistMessageScalarWhereInput | ArtistMessageScalarWhereInput[]
  }

  export type ArtistUncheckedUpdateManyWithoutFandomNestedInput = {
    create?: XOR<ArtistCreateWithoutFandomInput, ArtistUncheckedCreateWithoutFandomInput> | ArtistCreateWithoutFandomInput[] | ArtistUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: ArtistCreateOrConnectWithoutFandomInput | ArtistCreateOrConnectWithoutFandomInput[]
    upsert?: ArtistUpsertWithWhereUniqueWithoutFandomInput | ArtistUpsertWithWhereUniqueWithoutFandomInput[]
    createMany?: ArtistCreateManyFandomInputEnvelope
    set?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
    disconnect?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
    delete?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
    connect?: ArtistWhereUniqueInput | ArtistWhereUniqueInput[]
    update?: ArtistUpdateWithWhereUniqueWithoutFandomInput | ArtistUpdateWithWhereUniqueWithoutFandomInput[]
    updateMany?: ArtistUpdateManyWithWhereWithoutFandomInput | ArtistUpdateManyWithWhereWithoutFandomInput[]
    deleteMany?: ArtistScalarWhereInput | ArtistScalarWhereInput[]
  }

  export type MembershipPlanUncheckedUpdateManyWithoutFandomNestedInput = {
    create?: XOR<MembershipPlanCreateWithoutFandomInput, MembershipPlanUncheckedCreateWithoutFandomInput> | MembershipPlanCreateWithoutFandomInput[] | MembershipPlanUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: MembershipPlanCreateOrConnectWithoutFandomInput | MembershipPlanCreateOrConnectWithoutFandomInput[]
    upsert?: MembershipPlanUpsertWithWhereUniqueWithoutFandomInput | MembershipPlanUpsertWithWhereUniqueWithoutFandomInput[]
    createMany?: MembershipPlanCreateManyFandomInputEnvelope
    set?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
    disconnect?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
    delete?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
    connect?: MembershipPlanWhereUniqueInput | MembershipPlanWhereUniqueInput[]
    update?: MembershipPlanUpdateWithWhereUniqueWithoutFandomInput | MembershipPlanUpdateWithWhereUniqueWithoutFandomInput[]
    updateMany?: MembershipPlanUpdateManyWithWhereWithoutFandomInput | MembershipPlanUpdateManyWithWhereWithoutFandomInput[]
    deleteMany?: MembershipPlanScalarWhereInput | MembershipPlanScalarWhereInput[]
  }

  export type CommunityPostUncheckedUpdateManyWithoutFandomNestedInput = {
    create?: XOR<CommunityPostCreateWithoutFandomInput, CommunityPostUncheckedCreateWithoutFandomInput> | CommunityPostCreateWithoutFandomInput[] | CommunityPostUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: CommunityPostCreateOrConnectWithoutFandomInput | CommunityPostCreateOrConnectWithoutFandomInput[]
    upsert?: CommunityPostUpsertWithWhereUniqueWithoutFandomInput | CommunityPostUpsertWithWhereUniqueWithoutFandomInput[]
    createMany?: CommunityPostCreateManyFandomInputEnvelope
    set?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    disconnect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    delete?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    connect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    update?: CommunityPostUpdateWithWhereUniqueWithoutFandomInput | CommunityPostUpdateWithWhereUniqueWithoutFandomInput[]
    updateMany?: CommunityPostUpdateManyWithWhereWithoutFandomInput | CommunityPostUpdateManyWithWhereWithoutFandomInput[]
    deleteMany?: CommunityPostScalarWhereInput | CommunityPostScalarWhereInput[]
  }

  export type ArtistMessageUncheckedUpdateManyWithoutFandomNestedInput = {
    create?: XOR<ArtistMessageCreateWithoutFandomInput, ArtistMessageUncheckedCreateWithoutFandomInput> | ArtistMessageCreateWithoutFandomInput[] | ArtistMessageUncheckedCreateWithoutFandomInput[]
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutFandomInput | ArtistMessageCreateOrConnectWithoutFandomInput[]
    upsert?: ArtistMessageUpsertWithWhereUniqueWithoutFandomInput | ArtistMessageUpsertWithWhereUniqueWithoutFandomInput[]
    createMany?: ArtistMessageCreateManyFandomInputEnvelope
    set?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    disconnect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    delete?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    connect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    update?: ArtistMessageUpdateWithWhereUniqueWithoutFandomInput | ArtistMessageUpdateWithWhereUniqueWithoutFandomInput[]
    updateMany?: ArtistMessageUpdateManyWithWhereWithoutFandomInput | ArtistMessageUpdateManyWithWhereWithoutFandomInput[]
    deleteMany?: ArtistMessageScalarWhereInput | ArtistMessageScalarWhereInput[]
  }

  export type CommunityPostCreateNestedManyWithoutAuthorInput = {
    create?: XOR<CommunityPostCreateWithoutAuthorInput, CommunityPostUncheckedCreateWithoutAuthorInput> | CommunityPostCreateWithoutAuthorInput[] | CommunityPostUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CommunityPostCreateOrConnectWithoutAuthorInput | CommunityPostCreateOrConnectWithoutAuthorInput[]
    createMany?: CommunityPostCreateManyAuthorInputEnvelope
    connect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
  }

  export type CommunityCommentCreateNestedManyWithoutAuthorInput = {
    create?: XOR<CommunityCommentCreateWithoutAuthorInput, CommunityCommentUncheckedCreateWithoutAuthorInput> | CommunityCommentCreateWithoutAuthorInput[] | CommunityCommentUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CommunityCommentCreateOrConnectWithoutAuthorInput | CommunityCommentCreateOrConnectWithoutAuthorInput[]
    createMany?: CommunityCommentCreateManyAuthorInputEnvelope
    connect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
  }

  export type SubscriptionCreateNestedManyWithoutUserInput = {
    create?: XOR<SubscriptionCreateWithoutUserInput, SubscriptionUncheckedCreateWithoutUserInput> | SubscriptionCreateWithoutUserInput[] | SubscriptionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutUserInput | SubscriptionCreateOrConnectWithoutUserInput[]
    createMany?: SubscriptionCreateManyUserInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type PaymentCreateNestedManyWithoutUserInput = {
    create?: XOR<PaymentCreateWithoutUserInput, PaymentUncheckedCreateWithoutUserInput> | PaymentCreateWithoutUserInput[] | PaymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutUserInput | PaymentCreateOrConnectWithoutUserInput[]
    createMany?: PaymentCreateManyUserInputEnvelope
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
  }

  export type ReportCreateNestedManyWithoutReporterInput = {
    create?: XOR<ReportCreateWithoutReporterInput, ReportUncheckedCreateWithoutReporterInput> | ReportCreateWithoutReporterInput[] | ReportUncheckedCreateWithoutReporterInput[]
    connectOrCreate?: ReportCreateOrConnectWithoutReporterInput | ReportCreateOrConnectWithoutReporterInput[]
    createMany?: ReportCreateManyReporterInputEnvelope
    connect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
  }

  export type ModerationActionCreateNestedManyWithoutAdminUserInput = {
    create?: XOR<ModerationActionCreateWithoutAdminUserInput, ModerationActionUncheckedCreateWithoutAdminUserInput> | ModerationActionCreateWithoutAdminUserInput[] | ModerationActionUncheckedCreateWithoutAdminUserInput[]
    connectOrCreate?: ModerationActionCreateOrConnectWithoutAdminUserInput | ModerationActionCreateOrConnectWithoutAdminUserInput[]
    createMany?: ModerationActionCreateManyAdminUserInputEnvelope
    connect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
  }

  export type ArtistSelectionCreateNestedManyWithoutUserInput = {
    create?: XOR<ArtistSelectionCreateWithoutUserInput, ArtistSelectionUncheckedCreateWithoutUserInput> | ArtistSelectionCreateWithoutUserInput[] | ArtistSelectionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ArtistSelectionCreateOrConnectWithoutUserInput | ArtistSelectionCreateOrConnectWithoutUserInput[]
    createMany?: ArtistSelectionCreateManyUserInputEnvelope
    connect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
  }

  export type MessageRecipientCreateNestedManyWithoutUserInput = {
    create?: XOR<MessageRecipientCreateWithoutUserInput, MessageRecipientUncheckedCreateWithoutUserInput> | MessageRecipientCreateWithoutUserInput[] | MessageRecipientUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MessageRecipientCreateOrConnectWithoutUserInput | MessageRecipientCreateOrConnectWithoutUserInput[]
    createMany?: MessageRecipientCreateManyUserInputEnvelope
    connect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
  }

  export type CommunityPostUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: XOR<CommunityPostCreateWithoutAuthorInput, CommunityPostUncheckedCreateWithoutAuthorInput> | CommunityPostCreateWithoutAuthorInput[] | CommunityPostUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CommunityPostCreateOrConnectWithoutAuthorInput | CommunityPostCreateOrConnectWithoutAuthorInput[]
    createMany?: CommunityPostCreateManyAuthorInputEnvelope
    connect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
  }

  export type CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: XOR<CommunityCommentCreateWithoutAuthorInput, CommunityCommentUncheckedCreateWithoutAuthorInput> | CommunityCommentCreateWithoutAuthorInput[] | CommunityCommentUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CommunityCommentCreateOrConnectWithoutAuthorInput | CommunityCommentCreateOrConnectWithoutAuthorInput[]
    createMany?: CommunityCommentCreateManyAuthorInputEnvelope
    connect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
  }

  export type SubscriptionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SubscriptionCreateWithoutUserInput, SubscriptionUncheckedCreateWithoutUserInput> | SubscriptionCreateWithoutUserInput[] | SubscriptionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutUserInput | SubscriptionCreateOrConnectWithoutUserInput[]
    createMany?: SubscriptionCreateManyUserInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type PaymentUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<PaymentCreateWithoutUserInput, PaymentUncheckedCreateWithoutUserInput> | PaymentCreateWithoutUserInput[] | PaymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutUserInput | PaymentCreateOrConnectWithoutUserInput[]
    createMany?: PaymentCreateManyUserInputEnvelope
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
  }

  export type ReportUncheckedCreateNestedManyWithoutReporterInput = {
    create?: XOR<ReportCreateWithoutReporterInput, ReportUncheckedCreateWithoutReporterInput> | ReportCreateWithoutReporterInput[] | ReportUncheckedCreateWithoutReporterInput[]
    connectOrCreate?: ReportCreateOrConnectWithoutReporterInput | ReportCreateOrConnectWithoutReporterInput[]
    createMany?: ReportCreateManyReporterInputEnvelope
    connect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
  }

  export type ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput = {
    create?: XOR<ModerationActionCreateWithoutAdminUserInput, ModerationActionUncheckedCreateWithoutAdminUserInput> | ModerationActionCreateWithoutAdminUserInput[] | ModerationActionUncheckedCreateWithoutAdminUserInput[]
    connectOrCreate?: ModerationActionCreateOrConnectWithoutAdminUserInput | ModerationActionCreateOrConnectWithoutAdminUserInput[]
    createMany?: ModerationActionCreateManyAdminUserInputEnvelope
    connect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
  }

  export type ArtistSelectionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ArtistSelectionCreateWithoutUserInput, ArtistSelectionUncheckedCreateWithoutUserInput> | ArtistSelectionCreateWithoutUserInput[] | ArtistSelectionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ArtistSelectionCreateOrConnectWithoutUserInput | ArtistSelectionCreateOrConnectWithoutUserInput[]
    createMany?: ArtistSelectionCreateManyUserInputEnvelope
    connect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
  }

  export type MessageRecipientUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<MessageRecipientCreateWithoutUserInput, MessageRecipientUncheckedCreateWithoutUserInput> | MessageRecipientCreateWithoutUserInput[] | MessageRecipientUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MessageRecipientCreateOrConnectWithoutUserInput | MessageRecipientCreateOrConnectWithoutUserInput[]
    createMany?: MessageRecipientCreateManyUserInputEnvelope
    connect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type CommunityPostUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<CommunityPostCreateWithoutAuthorInput, CommunityPostUncheckedCreateWithoutAuthorInput> | CommunityPostCreateWithoutAuthorInput[] | CommunityPostUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CommunityPostCreateOrConnectWithoutAuthorInput | CommunityPostCreateOrConnectWithoutAuthorInput[]
    upsert?: CommunityPostUpsertWithWhereUniqueWithoutAuthorInput | CommunityPostUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: CommunityPostCreateManyAuthorInputEnvelope
    set?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    disconnect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    delete?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    connect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    update?: CommunityPostUpdateWithWhereUniqueWithoutAuthorInput | CommunityPostUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: CommunityPostUpdateManyWithWhereWithoutAuthorInput | CommunityPostUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: CommunityPostScalarWhereInput | CommunityPostScalarWhereInput[]
  }

  export type CommunityCommentUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<CommunityCommentCreateWithoutAuthorInput, CommunityCommentUncheckedCreateWithoutAuthorInput> | CommunityCommentCreateWithoutAuthorInput[] | CommunityCommentUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CommunityCommentCreateOrConnectWithoutAuthorInput | CommunityCommentCreateOrConnectWithoutAuthorInput[]
    upsert?: CommunityCommentUpsertWithWhereUniqueWithoutAuthorInput | CommunityCommentUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: CommunityCommentCreateManyAuthorInputEnvelope
    set?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    disconnect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    delete?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    connect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    update?: CommunityCommentUpdateWithWhereUniqueWithoutAuthorInput | CommunityCommentUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: CommunityCommentUpdateManyWithWhereWithoutAuthorInput | CommunityCommentUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: CommunityCommentScalarWhereInput | CommunityCommentScalarWhereInput[]
  }

  export type SubscriptionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SubscriptionCreateWithoutUserInput, SubscriptionUncheckedCreateWithoutUserInput> | SubscriptionCreateWithoutUserInput[] | SubscriptionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutUserInput | SubscriptionCreateOrConnectWithoutUserInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutUserInput | SubscriptionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SubscriptionCreateManyUserInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutUserInput | SubscriptionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutUserInput | SubscriptionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type PaymentUpdateManyWithoutUserNestedInput = {
    create?: XOR<PaymentCreateWithoutUserInput, PaymentUncheckedCreateWithoutUserInput> | PaymentCreateWithoutUserInput[] | PaymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutUserInput | PaymentCreateOrConnectWithoutUserInput[]
    upsert?: PaymentUpsertWithWhereUniqueWithoutUserInput | PaymentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PaymentCreateManyUserInputEnvelope
    set?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    disconnect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    delete?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    update?: PaymentUpdateWithWhereUniqueWithoutUserInput | PaymentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PaymentUpdateManyWithWhereWithoutUserInput | PaymentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
  }

  export type ReportUpdateManyWithoutReporterNestedInput = {
    create?: XOR<ReportCreateWithoutReporterInput, ReportUncheckedCreateWithoutReporterInput> | ReportCreateWithoutReporterInput[] | ReportUncheckedCreateWithoutReporterInput[]
    connectOrCreate?: ReportCreateOrConnectWithoutReporterInput | ReportCreateOrConnectWithoutReporterInput[]
    upsert?: ReportUpsertWithWhereUniqueWithoutReporterInput | ReportUpsertWithWhereUniqueWithoutReporterInput[]
    createMany?: ReportCreateManyReporterInputEnvelope
    set?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    disconnect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    delete?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    connect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    update?: ReportUpdateWithWhereUniqueWithoutReporterInput | ReportUpdateWithWhereUniqueWithoutReporterInput[]
    updateMany?: ReportUpdateManyWithWhereWithoutReporterInput | ReportUpdateManyWithWhereWithoutReporterInput[]
    deleteMany?: ReportScalarWhereInput | ReportScalarWhereInput[]
  }

  export type ModerationActionUpdateManyWithoutAdminUserNestedInput = {
    create?: XOR<ModerationActionCreateWithoutAdminUserInput, ModerationActionUncheckedCreateWithoutAdminUserInput> | ModerationActionCreateWithoutAdminUserInput[] | ModerationActionUncheckedCreateWithoutAdminUserInput[]
    connectOrCreate?: ModerationActionCreateOrConnectWithoutAdminUserInput | ModerationActionCreateOrConnectWithoutAdminUserInput[]
    upsert?: ModerationActionUpsertWithWhereUniqueWithoutAdminUserInput | ModerationActionUpsertWithWhereUniqueWithoutAdminUserInput[]
    createMany?: ModerationActionCreateManyAdminUserInputEnvelope
    set?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    disconnect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    delete?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    connect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    update?: ModerationActionUpdateWithWhereUniqueWithoutAdminUserInput | ModerationActionUpdateWithWhereUniqueWithoutAdminUserInput[]
    updateMany?: ModerationActionUpdateManyWithWhereWithoutAdminUserInput | ModerationActionUpdateManyWithWhereWithoutAdminUserInput[]
    deleteMany?: ModerationActionScalarWhereInput | ModerationActionScalarWhereInput[]
  }

  export type ArtistSelectionUpdateManyWithoutUserNestedInput = {
    create?: XOR<ArtistSelectionCreateWithoutUserInput, ArtistSelectionUncheckedCreateWithoutUserInput> | ArtistSelectionCreateWithoutUserInput[] | ArtistSelectionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ArtistSelectionCreateOrConnectWithoutUserInput | ArtistSelectionCreateOrConnectWithoutUserInput[]
    upsert?: ArtistSelectionUpsertWithWhereUniqueWithoutUserInput | ArtistSelectionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ArtistSelectionCreateManyUserInputEnvelope
    set?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    disconnect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    delete?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    connect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    update?: ArtistSelectionUpdateWithWhereUniqueWithoutUserInput | ArtistSelectionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ArtistSelectionUpdateManyWithWhereWithoutUserInput | ArtistSelectionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ArtistSelectionScalarWhereInput | ArtistSelectionScalarWhereInput[]
  }

  export type MessageRecipientUpdateManyWithoutUserNestedInput = {
    create?: XOR<MessageRecipientCreateWithoutUserInput, MessageRecipientUncheckedCreateWithoutUserInput> | MessageRecipientCreateWithoutUserInput[] | MessageRecipientUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MessageRecipientCreateOrConnectWithoutUserInput | MessageRecipientCreateOrConnectWithoutUserInput[]
    upsert?: MessageRecipientUpsertWithWhereUniqueWithoutUserInput | MessageRecipientUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: MessageRecipientCreateManyUserInputEnvelope
    set?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    disconnect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    delete?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    connect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    update?: MessageRecipientUpdateWithWhereUniqueWithoutUserInput | MessageRecipientUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: MessageRecipientUpdateManyWithWhereWithoutUserInput | MessageRecipientUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: MessageRecipientScalarWhereInput | MessageRecipientScalarWhereInput[]
  }

  export type CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<CommunityPostCreateWithoutAuthorInput, CommunityPostUncheckedCreateWithoutAuthorInput> | CommunityPostCreateWithoutAuthorInput[] | CommunityPostUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CommunityPostCreateOrConnectWithoutAuthorInput | CommunityPostCreateOrConnectWithoutAuthorInput[]
    upsert?: CommunityPostUpsertWithWhereUniqueWithoutAuthorInput | CommunityPostUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: CommunityPostCreateManyAuthorInputEnvelope
    set?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    disconnect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    delete?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    connect?: CommunityPostWhereUniqueInput | CommunityPostWhereUniqueInput[]
    update?: CommunityPostUpdateWithWhereUniqueWithoutAuthorInput | CommunityPostUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: CommunityPostUpdateManyWithWhereWithoutAuthorInput | CommunityPostUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: CommunityPostScalarWhereInput | CommunityPostScalarWhereInput[]
  }

  export type CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: XOR<CommunityCommentCreateWithoutAuthorInput, CommunityCommentUncheckedCreateWithoutAuthorInput> | CommunityCommentCreateWithoutAuthorInput[] | CommunityCommentUncheckedCreateWithoutAuthorInput[]
    connectOrCreate?: CommunityCommentCreateOrConnectWithoutAuthorInput | CommunityCommentCreateOrConnectWithoutAuthorInput[]
    upsert?: CommunityCommentUpsertWithWhereUniqueWithoutAuthorInput | CommunityCommentUpsertWithWhereUniqueWithoutAuthorInput[]
    createMany?: CommunityCommentCreateManyAuthorInputEnvelope
    set?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    disconnect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    delete?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    connect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    update?: CommunityCommentUpdateWithWhereUniqueWithoutAuthorInput | CommunityCommentUpdateWithWhereUniqueWithoutAuthorInput[]
    updateMany?: CommunityCommentUpdateManyWithWhereWithoutAuthorInput | CommunityCommentUpdateManyWithWhereWithoutAuthorInput[]
    deleteMany?: CommunityCommentScalarWhereInput | CommunityCommentScalarWhereInput[]
  }

  export type SubscriptionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SubscriptionCreateWithoutUserInput, SubscriptionUncheckedCreateWithoutUserInput> | SubscriptionCreateWithoutUserInput[] | SubscriptionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutUserInput | SubscriptionCreateOrConnectWithoutUserInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutUserInput | SubscriptionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SubscriptionCreateManyUserInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutUserInput | SubscriptionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutUserInput | SubscriptionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type PaymentUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<PaymentCreateWithoutUserInput, PaymentUncheckedCreateWithoutUserInput> | PaymentCreateWithoutUserInput[] | PaymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutUserInput | PaymentCreateOrConnectWithoutUserInput[]
    upsert?: PaymentUpsertWithWhereUniqueWithoutUserInput | PaymentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PaymentCreateManyUserInputEnvelope
    set?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    disconnect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    delete?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    update?: PaymentUpdateWithWhereUniqueWithoutUserInput | PaymentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PaymentUpdateManyWithWhereWithoutUserInput | PaymentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
  }

  export type ReportUncheckedUpdateManyWithoutReporterNestedInput = {
    create?: XOR<ReportCreateWithoutReporterInput, ReportUncheckedCreateWithoutReporterInput> | ReportCreateWithoutReporterInput[] | ReportUncheckedCreateWithoutReporterInput[]
    connectOrCreate?: ReportCreateOrConnectWithoutReporterInput | ReportCreateOrConnectWithoutReporterInput[]
    upsert?: ReportUpsertWithWhereUniqueWithoutReporterInput | ReportUpsertWithWhereUniqueWithoutReporterInput[]
    createMany?: ReportCreateManyReporterInputEnvelope
    set?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    disconnect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    delete?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    connect?: ReportWhereUniqueInput | ReportWhereUniqueInput[]
    update?: ReportUpdateWithWhereUniqueWithoutReporterInput | ReportUpdateWithWhereUniqueWithoutReporterInput[]
    updateMany?: ReportUpdateManyWithWhereWithoutReporterInput | ReportUpdateManyWithWhereWithoutReporterInput[]
    deleteMany?: ReportScalarWhereInput | ReportScalarWhereInput[]
  }

  export type ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput = {
    create?: XOR<ModerationActionCreateWithoutAdminUserInput, ModerationActionUncheckedCreateWithoutAdminUserInput> | ModerationActionCreateWithoutAdminUserInput[] | ModerationActionUncheckedCreateWithoutAdminUserInput[]
    connectOrCreate?: ModerationActionCreateOrConnectWithoutAdminUserInput | ModerationActionCreateOrConnectWithoutAdminUserInput[]
    upsert?: ModerationActionUpsertWithWhereUniqueWithoutAdminUserInput | ModerationActionUpsertWithWhereUniqueWithoutAdminUserInput[]
    createMany?: ModerationActionCreateManyAdminUserInputEnvelope
    set?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    disconnect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    delete?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    connect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    update?: ModerationActionUpdateWithWhereUniqueWithoutAdminUserInput | ModerationActionUpdateWithWhereUniqueWithoutAdminUserInput[]
    updateMany?: ModerationActionUpdateManyWithWhereWithoutAdminUserInput | ModerationActionUpdateManyWithWhereWithoutAdminUserInput[]
    deleteMany?: ModerationActionScalarWhereInput | ModerationActionScalarWhereInput[]
  }

  export type ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ArtistSelectionCreateWithoutUserInput, ArtistSelectionUncheckedCreateWithoutUserInput> | ArtistSelectionCreateWithoutUserInput[] | ArtistSelectionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ArtistSelectionCreateOrConnectWithoutUserInput | ArtistSelectionCreateOrConnectWithoutUserInput[]
    upsert?: ArtistSelectionUpsertWithWhereUniqueWithoutUserInput | ArtistSelectionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ArtistSelectionCreateManyUserInputEnvelope
    set?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    disconnect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    delete?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    connect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    update?: ArtistSelectionUpdateWithWhereUniqueWithoutUserInput | ArtistSelectionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ArtistSelectionUpdateManyWithWhereWithoutUserInput | ArtistSelectionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ArtistSelectionScalarWhereInput | ArtistSelectionScalarWhereInput[]
  }

  export type MessageRecipientUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<MessageRecipientCreateWithoutUserInput, MessageRecipientUncheckedCreateWithoutUserInput> | MessageRecipientCreateWithoutUserInput[] | MessageRecipientUncheckedCreateWithoutUserInput[]
    connectOrCreate?: MessageRecipientCreateOrConnectWithoutUserInput | MessageRecipientCreateOrConnectWithoutUserInput[]
    upsert?: MessageRecipientUpsertWithWhereUniqueWithoutUserInput | MessageRecipientUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: MessageRecipientCreateManyUserInputEnvelope
    set?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    disconnect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    delete?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    connect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    update?: MessageRecipientUpdateWithWhereUniqueWithoutUserInput | MessageRecipientUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: MessageRecipientUpdateManyWithWhereWithoutUserInput | MessageRecipientUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: MessageRecipientScalarWhereInput | MessageRecipientScalarWhereInput[]
  }

  export type FandomCreateNestedOneWithoutArtistsInput = {
    create?: XOR<FandomCreateWithoutArtistsInput, FandomUncheckedCreateWithoutArtistsInput>
    connectOrCreate?: FandomCreateOrConnectWithoutArtistsInput
    connect?: FandomWhereUniqueInput
  }

  export type ArtistMessageCreateNestedManyWithoutArtistInput = {
    create?: XOR<ArtistMessageCreateWithoutArtistInput, ArtistMessageUncheckedCreateWithoutArtistInput> | ArtistMessageCreateWithoutArtistInput[] | ArtistMessageUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutArtistInput | ArtistMessageCreateOrConnectWithoutArtistInput[]
    createMany?: ArtistMessageCreateManyArtistInputEnvelope
    connect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
  }

  export type ArtistSelectionCreateNestedManyWithoutArtistInput = {
    create?: XOR<ArtistSelectionCreateWithoutArtistInput, ArtistSelectionUncheckedCreateWithoutArtistInput> | ArtistSelectionCreateWithoutArtistInput[] | ArtistSelectionUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtistSelectionCreateOrConnectWithoutArtistInput | ArtistSelectionCreateOrConnectWithoutArtistInput[]
    createMany?: ArtistSelectionCreateManyArtistInputEnvelope
    connect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
  }

  export type ArtistMessageUncheckedCreateNestedManyWithoutArtistInput = {
    create?: XOR<ArtistMessageCreateWithoutArtistInput, ArtistMessageUncheckedCreateWithoutArtistInput> | ArtistMessageCreateWithoutArtistInput[] | ArtistMessageUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutArtistInput | ArtistMessageCreateOrConnectWithoutArtistInput[]
    createMany?: ArtistMessageCreateManyArtistInputEnvelope
    connect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
  }

  export type ArtistSelectionUncheckedCreateNestedManyWithoutArtistInput = {
    create?: XOR<ArtistSelectionCreateWithoutArtistInput, ArtistSelectionUncheckedCreateWithoutArtistInput> | ArtistSelectionCreateWithoutArtistInput[] | ArtistSelectionUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtistSelectionCreateOrConnectWithoutArtistInput | ArtistSelectionCreateOrConnectWithoutArtistInput[]
    createMany?: ArtistSelectionCreateManyArtistInputEnvelope
    connect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
  }

  export type FandomUpdateOneRequiredWithoutArtistsNestedInput = {
    create?: XOR<FandomCreateWithoutArtistsInput, FandomUncheckedCreateWithoutArtistsInput>
    connectOrCreate?: FandomCreateOrConnectWithoutArtistsInput
    upsert?: FandomUpsertWithoutArtistsInput
    connect?: FandomWhereUniqueInput
    update?: XOR<XOR<FandomUpdateToOneWithWhereWithoutArtistsInput, FandomUpdateWithoutArtistsInput>, FandomUncheckedUpdateWithoutArtistsInput>
  }

  export type ArtistMessageUpdateManyWithoutArtistNestedInput = {
    create?: XOR<ArtistMessageCreateWithoutArtistInput, ArtistMessageUncheckedCreateWithoutArtistInput> | ArtistMessageCreateWithoutArtistInput[] | ArtistMessageUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutArtistInput | ArtistMessageCreateOrConnectWithoutArtistInput[]
    upsert?: ArtistMessageUpsertWithWhereUniqueWithoutArtistInput | ArtistMessageUpsertWithWhereUniqueWithoutArtistInput[]
    createMany?: ArtistMessageCreateManyArtistInputEnvelope
    set?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    disconnect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    delete?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    connect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    update?: ArtistMessageUpdateWithWhereUniqueWithoutArtistInput | ArtistMessageUpdateWithWhereUniqueWithoutArtistInput[]
    updateMany?: ArtistMessageUpdateManyWithWhereWithoutArtistInput | ArtistMessageUpdateManyWithWhereWithoutArtistInput[]
    deleteMany?: ArtistMessageScalarWhereInput | ArtistMessageScalarWhereInput[]
  }

  export type ArtistSelectionUpdateManyWithoutArtistNestedInput = {
    create?: XOR<ArtistSelectionCreateWithoutArtistInput, ArtistSelectionUncheckedCreateWithoutArtistInput> | ArtistSelectionCreateWithoutArtistInput[] | ArtistSelectionUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtistSelectionCreateOrConnectWithoutArtistInput | ArtistSelectionCreateOrConnectWithoutArtistInput[]
    upsert?: ArtistSelectionUpsertWithWhereUniqueWithoutArtistInput | ArtistSelectionUpsertWithWhereUniqueWithoutArtistInput[]
    createMany?: ArtistSelectionCreateManyArtistInputEnvelope
    set?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    disconnect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    delete?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    connect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    update?: ArtistSelectionUpdateWithWhereUniqueWithoutArtistInput | ArtistSelectionUpdateWithWhereUniqueWithoutArtistInput[]
    updateMany?: ArtistSelectionUpdateManyWithWhereWithoutArtistInput | ArtistSelectionUpdateManyWithWhereWithoutArtistInput[]
    deleteMany?: ArtistSelectionScalarWhereInput | ArtistSelectionScalarWhereInput[]
  }

  export type ArtistMessageUncheckedUpdateManyWithoutArtistNestedInput = {
    create?: XOR<ArtistMessageCreateWithoutArtistInput, ArtistMessageUncheckedCreateWithoutArtistInput> | ArtistMessageCreateWithoutArtistInput[] | ArtistMessageUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutArtistInput | ArtistMessageCreateOrConnectWithoutArtistInput[]
    upsert?: ArtistMessageUpsertWithWhereUniqueWithoutArtistInput | ArtistMessageUpsertWithWhereUniqueWithoutArtistInput[]
    createMany?: ArtistMessageCreateManyArtistInputEnvelope
    set?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    disconnect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    delete?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    connect?: ArtistMessageWhereUniqueInput | ArtistMessageWhereUniqueInput[]
    update?: ArtistMessageUpdateWithWhereUniqueWithoutArtistInput | ArtistMessageUpdateWithWhereUniqueWithoutArtistInput[]
    updateMany?: ArtistMessageUpdateManyWithWhereWithoutArtistInput | ArtistMessageUpdateManyWithWhereWithoutArtistInput[]
    deleteMany?: ArtistMessageScalarWhereInput | ArtistMessageScalarWhereInput[]
  }

  export type ArtistSelectionUncheckedUpdateManyWithoutArtistNestedInput = {
    create?: XOR<ArtistSelectionCreateWithoutArtistInput, ArtistSelectionUncheckedCreateWithoutArtistInput> | ArtistSelectionCreateWithoutArtistInput[] | ArtistSelectionUncheckedCreateWithoutArtistInput[]
    connectOrCreate?: ArtistSelectionCreateOrConnectWithoutArtistInput | ArtistSelectionCreateOrConnectWithoutArtistInput[]
    upsert?: ArtistSelectionUpsertWithWhereUniqueWithoutArtistInput | ArtistSelectionUpsertWithWhereUniqueWithoutArtistInput[]
    createMany?: ArtistSelectionCreateManyArtistInputEnvelope
    set?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    disconnect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    delete?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    connect?: ArtistSelectionWhereUniqueInput | ArtistSelectionWhereUniqueInput[]
    update?: ArtistSelectionUpdateWithWhereUniqueWithoutArtistInput | ArtistSelectionUpdateWithWhereUniqueWithoutArtistInput[]
    updateMany?: ArtistSelectionUpdateManyWithWhereWithoutArtistInput | ArtistSelectionUpdateManyWithWhereWithoutArtistInput[]
    deleteMany?: ArtistSelectionScalarWhereInput | ArtistSelectionScalarWhereInput[]
  }

  export type CommunityPostCreatemediaUrlsInput = {
    set: string[]
  }

  export type FandomCreateNestedOneWithoutPostsInput = {
    create?: XOR<FandomCreateWithoutPostsInput, FandomUncheckedCreateWithoutPostsInput>
    connectOrCreate?: FandomCreateOrConnectWithoutPostsInput
    connect?: FandomWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutPostsInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    connect?: UserWhereUniqueInput
  }

  export type CommunityCommentCreateNestedManyWithoutPostInput = {
    create?: XOR<CommunityCommentCreateWithoutPostInput, CommunityCommentUncheckedCreateWithoutPostInput> | CommunityCommentCreateWithoutPostInput[] | CommunityCommentUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommunityCommentCreateOrConnectWithoutPostInput | CommunityCommentCreateOrConnectWithoutPostInput[]
    createMany?: CommunityCommentCreateManyPostInputEnvelope
    connect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
  }

  export type CommunityCommentUncheckedCreateNestedManyWithoutPostInput = {
    create?: XOR<CommunityCommentCreateWithoutPostInput, CommunityCommentUncheckedCreateWithoutPostInput> | CommunityCommentCreateWithoutPostInput[] | CommunityCommentUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommunityCommentCreateOrConnectWithoutPostInput | CommunityCommentCreateOrConnectWithoutPostInput[]
    createMany?: CommunityCommentCreateManyPostInputEnvelope
    connect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
  }

  export type CommunityPostUpdatemediaUrlsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FandomUpdateOneRequiredWithoutPostsNestedInput = {
    create?: XOR<FandomCreateWithoutPostsInput, FandomUncheckedCreateWithoutPostsInput>
    connectOrCreate?: FandomCreateOrConnectWithoutPostsInput
    upsert?: FandomUpsertWithoutPostsInput
    connect?: FandomWhereUniqueInput
    update?: XOR<XOR<FandomUpdateToOneWithWhereWithoutPostsInput, FandomUpdateWithoutPostsInput>, FandomUncheckedUpdateWithoutPostsInput>
  }

  export type UserUpdateOneRequiredWithoutPostsNestedInput = {
    create?: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPostsInput
    upsert?: UserUpsertWithoutPostsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPostsInput, UserUpdateWithoutPostsInput>, UserUncheckedUpdateWithoutPostsInput>
  }

  export type CommunityCommentUpdateManyWithoutPostNestedInput = {
    create?: XOR<CommunityCommentCreateWithoutPostInput, CommunityCommentUncheckedCreateWithoutPostInput> | CommunityCommentCreateWithoutPostInput[] | CommunityCommentUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommunityCommentCreateOrConnectWithoutPostInput | CommunityCommentCreateOrConnectWithoutPostInput[]
    upsert?: CommunityCommentUpsertWithWhereUniqueWithoutPostInput | CommunityCommentUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: CommunityCommentCreateManyPostInputEnvelope
    set?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    disconnect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    delete?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    connect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    update?: CommunityCommentUpdateWithWhereUniqueWithoutPostInput | CommunityCommentUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: CommunityCommentUpdateManyWithWhereWithoutPostInput | CommunityCommentUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: CommunityCommentScalarWhereInput | CommunityCommentScalarWhereInput[]
  }

  export type CommunityCommentUncheckedUpdateManyWithoutPostNestedInput = {
    create?: XOR<CommunityCommentCreateWithoutPostInput, CommunityCommentUncheckedCreateWithoutPostInput> | CommunityCommentCreateWithoutPostInput[] | CommunityCommentUncheckedCreateWithoutPostInput[]
    connectOrCreate?: CommunityCommentCreateOrConnectWithoutPostInput | CommunityCommentCreateOrConnectWithoutPostInput[]
    upsert?: CommunityCommentUpsertWithWhereUniqueWithoutPostInput | CommunityCommentUpsertWithWhereUniqueWithoutPostInput[]
    createMany?: CommunityCommentCreateManyPostInputEnvelope
    set?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    disconnect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    delete?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    connect?: CommunityCommentWhereUniqueInput | CommunityCommentWhereUniqueInput[]
    update?: CommunityCommentUpdateWithWhereUniqueWithoutPostInput | CommunityCommentUpdateWithWhereUniqueWithoutPostInput[]
    updateMany?: CommunityCommentUpdateManyWithWhereWithoutPostInput | CommunityCommentUpdateManyWithWhereWithoutPostInput[]
    deleteMany?: CommunityCommentScalarWhereInput | CommunityCommentScalarWhereInput[]
  }

  export type CommunityPostCreateNestedOneWithoutCommentsInput = {
    create?: XOR<CommunityPostCreateWithoutCommentsInput, CommunityPostUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: CommunityPostCreateOrConnectWithoutCommentsInput
    connect?: CommunityPostWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutCommentsInput = {
    create?: XOR<UserCreateWithoutCommentsInput, UserUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCommentsInput
    connect?: UserWhereUniqueInput
  }

  export type CommunityPostUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: XOR<CommunityPostCreateWithoutCommentsInput, CommunityPostUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: CommunityPostCreateOrConnectWithoutCommentsInput
    upsert?: CommunityPostUpsertWithoutCommentsInput
    connect?: CommunityPostWhereUniqueInput
    update?: XOR<XOR<CommunityPostUpdateToOneWithWhereWithoutCommentsInput, CommunityPostUpdateWithoutCommentsInput>, CommunityPostUncheckedUpdateWithoutCommentsInput>
  }

  export type UserUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: XOR<UserCreateWithoutCommentsInput, UserUncheckedCreateWithoutCommentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCommentsInput
    upsert?: UserUpsertWithoutCommentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCommentsInput, UserUpdateWithoutCommentsInput>, UserUncheckedUpdateWithoutCommentsInput>
  }

  export type FandomCreateNestedOneWithoutMessagesInput = {
    create?: XOR<FandomCreateWithoutMessagesInput, FandomUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: FandomCreateOrConnectWithoutMessagesInput
    connect?: FandomWhereUniqueInput
  }

  export type ArtistCreateNestedOneWithoutMessagesInput = {
    create?: XOR<ArtistCreateWithoutMessagesInput, ArtistUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: ArtistCreateOrConnectWithoutMessagesInput
    connect?: ArtistWhereUniqueInput
  }

  export type MessageRecipientCreateNestedManyWithoutMessageInput = {
    create?: XOR<MessageRecipientCreateWithoutMessageInput, MessageRecipientUncheckedCreateWithoutMessageInput> | MessageRecipientCreateWithoutMessageInput[] | MessageRecipientUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: MessageRecipientCreateOrConnectWithoutMessageInput | MessageRecipientCreateOrConnectWithoutMessageInput[]
    createMany?: MessageRecipientCreateManyMessageInputEnvelope
    connect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
  }

  export type MessageRecipientUncheckedCreateNestedManyWithoutMessageInput = {
    create?: XOR<MessageRecipientCreateWithoutMessageInput, MessageRecipientUncheckedCreateWithoutMessageInput> | MessageRecipientCreateWithoutMessageInput[] | MessageRecipientUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: MessageRecipientCreateOrConnectWithoutMessageInput | MessageRecipientCreateOrConnectWithoutMessageInput[]
    createMany?: MessageRecipientCreateManyMessageInputEnvelope
    connect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
  }

  export type FandomUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<FandomCreateWithoutMessagesInput, FandomUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: FandomCreateOrConnectWithoutMessagesInput
    upsert?: FandomUpsertWithoutMessagesInput
    connect?: FandomWhereUniqueInput
    update?: XOR<XOR<FandomUpdateToOneWithWhereWithoutMessagesInput, FandomUpdateWithoutMessagesInput>, FandomUncheckedUpdateWithoutMessagesInput>
  }

  export type ArtistUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<ArtistCreateWithoutMessagesInput, ArtistUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: ArtistCreateOrConnectWithoutMessagesInput
    upsert?: ArtistUpsertWithoutMessagesInput
    connect?: ArtistWhereUniqueInput
    update?: XOR<XOR<ArtistUpdateToOneWithWhereWithoutMessagesInput, ArtistUpdateWithoutMessagesInput>, ArtistUncheckedUpdateWithoutMessagesInput>
  }

  export type MessageRecipientUpdateManyWithoutMessageNestedInput = {
    create?: XOR<MessageRecipientCreateWithoutMessageInput, MessageRecipientUncheckedCreateWithoutMessageInput> | MessageRecipientCreateWithoutMessageInput[] | MessageRecipientUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: MessageRecipientCreateOrConnectWithoutMessageInput | MessageRecipientCreateOrConnectWithoutMessageInput[]
    upsert?: MessageRecipientUpsertWithWhereUniqueWithoutMessageInput | MessageRecipientUpsertWithWhereUniqueWithoutMessageInput[]
    createMany?: MessageRecipientCreateManyMessageInputEnvelope
    set?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    disconnect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    delete?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    connect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    update?: MessageRecipientUpdateWithWhereUniqueWithoutMessageInput | MessageRecipientUpdateWithWhereUniqueWithoutMessageInput[]
    updateMany?: MessageRecipientUpdateManyWithWhereWithoutMessageInput | MessageRecipientUpdateManyWithWhereWithoutMessageInput[]
    deleteMany?: MessageRecipientScalarWhereInput | MessageRecipientScalarWhereInput[]
  }

  export type MessageRecipientUncheckedUpdateManyWithoutMessageNestedInput = {
    create?: XOR<MessageRecipientCreateWithoutMessageInput, MessageRecipientUncheckedCreateWithoutMessageInput> | MessageRecipientCreateWithoutMessageInput[] | MessageRecipientUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: MessageRecipientCreateOrConnectWithoutMessageInput | MessageRecipientCreateOrConnectWithoutMessageInput[]
    upsert?: MessageRecipientUpsertWithWhereUniqueWithoutMessageInput | MessageRecipientUpsertWithWhereUniqueWithoutMessageInput[]
    createMany?: MessageRecipientCreateManyMessageInputEnvelope
    set?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    disconnect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    delete?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    connect?: MessageRecipientWhereUniqueInput | MessageRecipientWhereUniqueInput[]
    update?: MessageRecipientUpdateWithWhereUniqueWithoutMessageInput | MessageRecipientUpdateWithWhereUniqueWithoutMessageInput[]
    updateMany?: MessageRecipientUpdateManyWithWhereWithoutMessageInput | MessageRecipientUpdateManyWithWhereWithoutMessageInput[]
    deleteMany?: MessageRecipientScalarWhereInput | MessageRecipientScalarWhereInput[]
  }

  export type FandomCreateNestedOneWithoutPlansInput = {
    create?: XOR<FandomCreateWithoutPlansInput, FandomUncheckedCreateWithoutPlansInput>
    connectOrCreate?: FandomCreateOrConnectWithoutPlansInput
    connect?: FandomWhereUniqueInput
  }

  export type SubscriptionCreateNestedManyWithoutMembershipPlanInput = {
    create?: XOR<SubscriptionCreateWithoutMembershipPlanInput, SubscriptionUncheckedCreateWithoutMembershipPlanInput> | SubscriptionCreateWithoutMembershipPlanInput[] | SubscriptionUncheckedCreateWithoutMembershipPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutMembershipPlanInput | SubscriptionCreateOrConnectWithoutMembershipPlanInput[]
    createMany?: SubscriptionCreateManyMembershipPlanInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type SubscriptionUncheckedCreateNestedManyWithoutMembershipPlanInput = {
    create?: XOR<SubscriptionCreateWithoutMembershipPlanInput, SubscriptionUncheckedCreateWithoutMembershipPlanInput> | SubscriptionCreateWithoutMembershipPlanInput[] | SubscriptionUncheckedCreateWithoutMembershipPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutMembershipPlanInput | SubscriptionCreateOrConnectWithoutMembershipPlanInput[]
    createMany?: SubscriptionCreateManyMembershipPlanInputEnvelope
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
  }

  export type FandomUpdateOneRequiredWithoutPlansNestedInput = {
    create?: XOR<FandomCreateWithoutPlansInput, FandomUncheckedCreateWithoutPlansInput>
    connectOrCreate?: FandomCreateOrConnectWithoutPlansInput
    upsert?: FandomUpsertWithoutPlansInput
    connect?: FandomWhereUniqueInput
    update?: XOR<XOR<FandomUpdateToOneWithWhereWithoutPlansInput, FandomUpdateWithoutPlansInput>, FandomUncheckedUpdateWithoutPlansInput>
  }

  export type SubscriptionUpdateManyWithoutMembershipPlanNestedInput = {
    create?: XOR<SubscriptionCreateWithoutMembershipPlanInput, SubscriptionUncheckedCreateWithoutMembershipPlanInput> | SubscriptionCreateWithoutMembershipPlanInput[] | SubscriptionUncheckedCreateWithoutMembershipPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutMembershipPlanInput | SubscriptionCreateOrConnectWithoutMembershipPlanInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutMembershipPlanInput | SubscriptionUpsertWithWhereUniqueWithoutMembershipPlanInput[]
    createMany?: SubscriptionCreateManyMembershipPlanInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutMembershipPlanInput | SubscriptionUpdateWithWhereUniqueWithoutMembershipPlanInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutMembershipPlanInput | SubscriptionUpdateManyWithWhereWithoutMembershipPlanInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type SubscriptionUncheckedUpdateManyWithoutMembershipPlanNestedInput = {
    create?: XOR<SubscriptionCreateWithoutMembershipPlanInput, SubscriptionUncheckedCreateWithoutMembershipPlanInput> | SubscriptionCreateWithoutMembershipPlanInput[] | SubscriptionUncheckedCreateWithoutMembershipPlanInput[]
    connectOrCreate?: SubscriptionCreateOrConnectWithoutMembershipPlanInput | SubscriptionCreateOrConnectWithoutMembershipPlanInput[]
    upsert?: SubscriptionUpsertWithWhereUniqueWithoutMembershipPlanInput | SubscriptionUpsertWithWhereUniqueWithoutMembershipPlanInput[]
    createMany?: SubscriptionCreateManyMembershipPlanInputEnvelope
    set?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    disconnect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    delete?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    connect?: SubscriptionWhereUniqueInput | SubscriptionWhereUniqueInput[]
    update?: SubscriptionUpdateWithWhereUniqueWithoutMembershipPlanInput | SubscriptionUpdateWithWhereUniqueWithoutMembershipPlanInput[]
    updateMany?: SubscriptionUpdateManyWithWhereWithoutMembershipPlanInput | SubscriptionUpdateManyWithWhereWithoutMembershipPlanInput[]
    deleteMany?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSubscriptionsInput = {
    create?: XOR<UserCreateWithoutSubscriptionsInput, UserUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSubscriptionsInput
    connect?: UserWhereUniqueInput
  }

  export type MembershipPlanCreateNestedOneWithoutSubscriptionsInput = {
    create?: XOR<MembershipPlanCreateWithoutSubscriptionsInput, MembershipPlanUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: MembershipPlanCreateOrConnectWithoutSubscriptionsInput
    connect?: MembershipPlanWhereUniqueInput
  }

  export type PaymentCreateNestedManyWithoutSubscriptionInput = {
    create?: XOR<PaymentCreateWithoutSubscriptionInput, PaymentUncheckedCreateWithoutSubscriptionInput> | PaymentCreateWithoutSubscriptionInput[] | PaymentUncheckedCreateWithoutSubscriptionInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutSubscriptionInput | PaymentCreateOrConnectWithoutSubscriptionInput[]
    createMany?: PaymentCreateManySubscriptionInputEnvelope
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
  }

  export type PaymentUncheckedCreateNestedManyWithoutSubscriptionInput = {
    create?: XOR<PaymentCreateWithoutSubscriptionInput, PaymentUncheckedCreateWithoutSubscriptionInput> | PaymentCreateWithoutSubscriptionInput[] | PaymentUncheckedCreateWithoutSubscriptionInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutSubscriptionInput | PaymentCreateOrConnectWithoutSubscriptionInput[]
    createMany?: PaymentCreateManySubscriptionInputEnvelope
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
  }

  export type EnumSubscriptionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SubscriptionStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: XOR<UserCreateWithoutSubscriptionsInput, UserUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSubscriptionsInput
    upsert?: UserUpsertWithoutSubscriptionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSubscriptionsInput, UserUpdateWithoutSubscriptionsInput>, UserUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: XOR<MembershipPlanCreateWithoutSubscriptionsInput, MembershipPlanUncheckedCreateWithoutSubscriptionsInput>
    connectOrCreate?: MembershipPlanCreateOrConnectWithoutSubscriptionsInput
    upsert?: MembershipPlanUpsertWithoutSubscriptionsInput
    connect?: MembershipPlanWhereUniqueInput
    update?: XOR<XOR<MembershipPlanUpdateToOneWithWhereWithoutSubscriptionsInput, MembershipPlanUpdateWithoutSubscriptionsInput>, MembershipPlanUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type PaymentUpdateManyWithoutSubscriptionNestedInput = {
    create?: XOR<PaymentCreateWithoutSubscriptionInput, PaymentUncheckedCreateWithoutSubscriptionInput> | PaymentCreateWithoutSubscriptionInput[] | PaymentUncheckedCreateWithoutSubscriptionInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutSubscriptionInput | PaymentCreateOrConnectWithoutSubscriptionInput[]
    upsert?: PaymentUpsertWithWhereUniqueWithoutSubscriptionInput | PaymentUpsertWithWhereUniqueWithoutSubscriptionInput[]
    createMany?: PaymentCreateManySubscriptionInputEnvelope
    set?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    disconnect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    delete?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    update?: PaymentUpdateWithWhereUniqueWithoutSubscriptionInput | PaymentUpdateWithWhereUniqueWithoutSubscriptionInput[]
    updateMany?: PaymentUpdateManyWithWhereWithoutSubscriptionInput | PaymentUpdateManyWithWhereWithoutSubscriptionInput[]
    deleteMany?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
  }

  export type PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput = {
    create?: XOR<PaymentCreateWithoutSubscriptionInput, PaymentUncheckedCreateWithoutSubscriptionInput> | PaymentCreateWithoutSubscriptionInput[] | PaymentUncheckedCreateWithoutSubscriptionInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutSubscriptionInput | PaymentCreateOrConnectWithoutSubscriptionInput[]
    upsert?: PaymentUpsertWithWhereUniqueWithoutSubscriptionInput | PaymentUpsertWithWhereUniqueWithoutSubscriptionInput[]
    createMany?: PaymentCreateManySubscriptionInputEnvelope
    set?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    disconnect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    delete?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    update?: PaymentUpdateWithWhereUniqueWithoutSubscriptionInput | PaymentUpdateWithWhereUniqueWithoutSubscriptionInput[]
    updateMany?: PaymentUpdateManyWithWhereWithoutSubscriptionInput | PaymentUpdateManyWithWhereWithoutSubscriptionInput[]
    deleteMany?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<UserCreateWithoutPaymentsInput, UserUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPaymentsInput
    connect?: UserWhereUniqueInput
  }

  export type SubscriptionCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<SubscriptionCreateWithoutPaymentsInput, SubscriptionUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPaymentsInput
    connect?: SubscriptionWhereUniqueInput
  }

  export type EnumPaymentStatusFieldUpdateOperationsInput = {
    set?: $Enums.PaymentStatus
  }

  export type UserUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<UserCreateWithoutPaymentsInput, UserUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutPaymentsInput
    upsert?: UserUpsertWithoutPaymentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPaymentsInput, UserUpdateWithoutPaymentsInput>, UserUncheckedUpdateWithoutPaymentsInput>
  }

  export type SubscriptionUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<SubscriptionCreateWithoutPaymentsInput, SubscriptionUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: SubscriptionCreateOrConnectWithoutPaymentsInput
    upsert?: SubscriptionUpsertWithoutPaymentsInput
    connect?: SubscriptionWhereUniqueInput
    update?: XOR<XOR<SubscriptionUpdateToOneWithWhereWithoutPaymentsInput, SubscriptionUpdateWithoutPaymentsInput>, SubscriptionUncheckedUpdateWithoutPaymentsInput>
  }

  export type UserCreateNestedOneWithoutReportsInput = {
    create?: XOR<UserCreateWithoutReportsInput, UserUncheckedCreateWithoutReportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutReportsInput
    connect?: UserWhereUniqueInput
  }

  export type ModerationActionCreateNestedManyWithoutReportInput = {
    create?: XOR<ModerationActionCreateWithoutReportInput, ModerationActionUncheckedCreateWithoutReportInput> | ModerationActionCreateWithoutReportInput[] | ModerationActionUncheckedCreateWithoutReportInput[]
    connectOrCreate?: ModerationActionCreateOrConnectWithoutReportInput | ModerationActionCreateOrConnectWithoutReportInput[]
    createMany?: ModerationActionCreateManyReportInputEnvelope
    connect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
  }

  export type ModerationActionUncheckedCreateNestedManyWithoutReportInput = {
    create?: XOR<ModerationActionCreateWithoutReportInput, ModerationActionUncheckedCreateWithoutReportInput> | ModerationActionCreateWithoutReportInput[] | ModerationActionUncheckedCreateWithoutReportInput[]
    connectOrCreate?: ModerationActionCreateOrConnectWithoutReportInput | ModerationActionCreateOrConnectWithoutReportInput[]
    createMany?: ModerationActionCreateManyReportInputEnvelope
    connect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
  }

  export type EnumReportTargetTypeFieldUpdateOperationsInput = {
    set?: $Enums.ReportTargetType
  }

  export type EnumReportStatusFieldUpdateOperationsInput = {
    set?: $Enums.ReportStatus
  }

  export type UserUpdateOneRequiredWithoutReportsNestedInput = {
    create?: XOR<UserCreateWithoutReportsInput, UserUncheckedCreateWithoutReportsInput>
    connectOrCreate?: UserCreateOrConnectWithoutReportsInput
    upsert?: UserUpsertWithoutReportsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutReportsInput, UserUpdateWithoutReportsInput>, UserUncheckedUpdateWithoutReportsInput>
  }

  export type ModerationActionUpdateManyWithoutReportNestedInput = {
    create?: XOR<ModerationActionCreateWithoutReportInput, ModerationActionUncheckedCreateWithoutReportInput> | ModerationActionCreateWithoutReportInput[] | ModerationActionUncheckedCreateWithoutReportInput[]
    connectOrCreate?: ModerationActionCreateOrConnectWithoutReportInput | ModerationActionCreateOrConnectWithoutReportInput[]
    upsert?: ModerationActionUpsertWithWhereUniqueWithoutReportInput | ModerationActionUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: ModerationActionCreateManyReportInputEnvelope
    set?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    disconnect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    delete?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    connect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    update?: ModerationActionUpdateWithWhereUniqueWithoutReportInput | ModerationActionUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: ModerationActionUpdateManyWithWhereWithoutReportInput | ModerationActionUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: ModerationActionScalarWhereInput | ModerationActionScalarWhereInput[]
  }

  export type ModerationActionUncheckedUpdateManyWithoutReportNestedInput = {
    create?: XOR<ModerationActionCreateWithoutReportInput, ModerationActionUncheckedCreateWithoutReportInput> | ModerationActionCreateWithoutReportInput[] | ModerationActionUncheckedCreateWithoutReportInput[]
    connectOrCreate?: ModerationActionCreateOrConnectWithoutReportInput | ModerationActionCreateOrConnectWithoutReportInput[]
    upsert?: ModerationActionUpsertWithWhereUniqueWithoutReportInput | ModerationActionUpsertWithWhereUniqueWithoutReportInput[]
    createMany?: ModerationActionCreateManyReportInputEnvelope
    set?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    disconnect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    delete?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    connect?: ModerationActionWhereUniqueInput | ModerationActionWhereUniqueInput[]
    update?: ModerationActionUpdateWithWhereUniqueWithoutReportInput | ModerationActionUpdateWithWhereUniqueWithoutReportInput[]
    updateMany?: ModerationActionUpdateManyWithWhereWithoutReportInput | ModerationActionUpdateManyWithWhereWithoutReportInput[]
    deleteMany?: ModerationActionScalarWhereInput | ModerationActionScalarWhereInput[]
  }

  export type ReportCreateNestedOneWithoutActionsInput = {
    create?: XOR<ReportCreateWithoutActionsInput, ReportUncheckedCreateWithoutActionsInput>
    connectOrCreate?: ReportCreateOrConnectWithoutActionsInput
    connect?: ReportWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutModerationActionsInput = {
    create?: XOR<UserCreateWithoutModerationActionsInput, UserUncheckedCreateWithoutModerationActionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutModerationActionsInput
    connect?: UserWhereUniqueInput
  }

  export type EnumModerationActionTypeFieldUpdateOperationsInput = {
    set?: $Enums.ModerationActionType
  }

  export type ReportUpdateOneRequiredWithoutActionsNestedInput = {
    create?: XOR<ReportCreateWithoutActionsInput, ReportUncheckedCreateWithoutActionsInput>
    connectOrCreate?: ReportCreateOrConnectWithoutActionsInput
    upsert?: ReportUpsertWithoutActionsInput
    connect?: ReportWhereUniqueInput
    update?: XOR<XOR<ReportUpdateToOneWithWhereWithoutActionsInput, ReportUpdateWithoutActionsInput>, ReportUncheckedUpdateWithoutActionsInput>
  }

  export type UserUpdateOneRequiredWithoutModerationActionsNestedInput = {
    create?: XOR<UserCreateWithoutModerationActionsInput, UserUncheckedCreateWithoutModerationActionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutModerationActionsInput
    upsert?: UserUpsertWithoutModerationActionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutModerationActionsInput, UserUpdateWithoutModerationActionsInput>, UserUncheckedUpdateWithoutModerationActionsInput>
  }

  export type UserCreateNestedOneWithoutArtistSelectionsInput = {
    create?: XOR<UserCreateWithoutArtistSelectionsInput, UserUncheckedCreateWithoutArtistSelectionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutArtistSelectionsInput
    connect?: UserWhereUniqueInput
  }

  export type ArtistCreateNestedOneWithoutSelectedByUsersInput = {
    create?: XOR<ArtistCreateWithoutSelectedByUsersInput, ArtistUncheckedCreateWithoutSelectedByUsersInput>
    connectOrCreate?: ArtistCreateOrConnectWithoutSelectedByUsersInput
    connect?: ArtistWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type UserUpdateOneRequiredWithoutArtistSelectionsNestedInput = {
    create?: XOR<UserCreateWithoutArtistSelectionsInput, UserUncheckedCreateWithoutArtistSelectionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutArtistSelectionsInput
    upsert?: UserUpsertWithoutArtistSelectionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutArtistSelectionsInput, UserUpdateWithoutArtistSelectionsInput>, UserUncheckedUpdateWithoutArtistSelectionsInput>
  }

  export type ArtistUpdateOneRequiredWithoutSelectedByUsersNestedInput = {
    create?: XOR<ArtistCreateWithoutSelectedByUsersInput, ArtistUncheckedCreateWithoutSelectedByUsersInput>
    connectOrCreate?: ArtistCreateOrConnectWithoutSelectedByUsersInput
    upsert?: ArtistUpsertWithoutSelectedByUsersInput
    connect?: ArtistWhereUniqueInput
    update?: XOR<XOR<ArtistUpdateToOneWithWhereWithoutSelectedByUsersInput, ArtistUpdateWithoutSelectedByUsersInput>, ArtistUncheckedUpdateWithoutSelectedByUsersInput>
  }

  export type ArtistMessageCreateNestedOneWithoutRecipientsInput = {
    create?: XOR<ArtistMessageCreateWithoutRecipientsInput, ArtistMessageUncheckedCreateWithoutRecipientsInput>
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutRecipientsInput
    connect?: ArtistMessageWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutMessageRecipientsInput = {
    create?: XOR<UserCreateWithoutMessageRecipientsInput, UserUncheckedCreateWithoutMessageRecipientsInput>
    connectOrCreate?: UserCreateOrConnectWithoutMessageRecipientsInput
    connect?: UserWhereUniqueInput
  }

  export type ArtistMessageUpdateOneRequiredWithoutRecipientsNestedInput = {
    create?: XOR<ArtistMessageCreateWithoutRecipientsInput, ArtistMessageUncheckedCreateWithoutRecipientsInput>
    connectOrCreate?: ArtistMessageCreateOrConnectWithoutRecipientsInput
    upsert?: ArtistMessageUpsertWithoutRecipientsInput
    connect?: ArtistMessageWhereUniqueInput
    update?: XOR<XOR<ArtistMessageUpdateToOneWithWhereWithoutRecipientsInput, ArtistMessageUpdateWithoutRecipientsInput>, ArtistMessageUncheckedUpdateWithoutRecipientsInput>
  }

  export type UserUpdateOneRequiredWithoutMessageRecipientsNestedInput = {
    create?: XOR<UserCreateWithoutMessageRecipientsInput, UserUncheckedCreateWithoutMessageRecipientsInput>
    connectOrCreate?: UserCreateOrConnectWithoutMessageRecipientsInput
    upsert?: UserUpsertWithoutMessageRecipientsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutMessageRecipientsInput, UserUpdateWithoutMessageRecipientsInput>, UserUncheckedUpdateWithoutMessageRecipientsInput>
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

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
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

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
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

  export type NestedEnumSubscriptionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusFilter<$PrismaModel> | $Enums.SubscriptionStatus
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

  export type NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SubscriptionStatus | EnumSubscriptionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.SubscriptionStatus[] | ListEnumSubscriptionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumSubscriptionStatusWithAggregatesFilter<$PrismaModel> | $Enums.SubscriptionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
    _max?: NestedEnumSubscriptionStatusFilter<$PrismaModel>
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

  export type NestedEnumPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | EnumPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentStatusFilter<$PrismaModel> | $Enums.PaymentStatus
  }

  export type NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentStatus | EnumPaymentStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentStatus[] | ListEnumPaymentStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PaymentStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentStatusFilter<$PrismaModel>
    _max?: NestedEnumPaymentStatusFilter<$PrismaModel>
  }

  export type NestedEnumReportTargetTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportTargetType | EnumReportTargetTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ReportTargetType[] | ListEnumReportTargetTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportTargetType[] | ListEnumReportTargetTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumReportTargetTypeFilter<$PrismaModel> | $Enums.ReportTargetType
  }

  export type NestedEnumReportStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusFilter<$PrismaModel> | $Enums.ReportStatus
  }

  export type NestedEnumReportTargetTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportTargetType | EnumReportTargetTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ReportTargetType[] | ListEnumReportTargetTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportTargetType[] | ListEnumReportTargetTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumReportTargetTypeWithAggregatesFilter<$PrismaModel> | $Enums.ReportTargetType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportTargetTypeFilter<$PrismaModel>
    _max?: NestedEnumReportTargetTypeFilter<$PrismaModel>
  }

  export type NestedEnumReportStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ReportStatus | EnumReportStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ReportStatus[] | ListEnumReportStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumReportStatusWithAggregatesFilter<$PrismaModel> | $Enums.ReportStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumReportStatusFilter<$PrismaModel>
    _max?: NestedEnumReportStatusFilter<$PrismaModel>
  }

  export type NestedEnumModerationActionTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ModerationActionType | EnumModerationActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ModerationActionType[] | ListEnumModerationActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ModerationActionType[] | ListEnumModerationActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumModerationActionTypeFilter<$PrismaModel> | $Enums.ModerationActionType
  }

  export type NestedEnumModerationActionTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ModerationActionType | EnumModerationActionTypeFieldRefInput<$PrismaModel>
    in?: $Enums.ModerationActionType[] | ListEnumModerationActionTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.ModerationActionType[] | ListEnumModerationActionTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumModerationActionTypeWithAggregatesFilter<$PrismaModel> | $Enums.ModerationActionType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumModerationActionTypeFilter<$PrismaModel>
    _max?: NestedEnumModerationActionTypeFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ArtistCreateWithoutFandomInput = {
    id?: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: ArtistMessageCreateNestedManyWithoutArtistInput
    selectedByUsers?: ArtistSelectionCreateNestedManyWithoutArtistInput
  }

  export type ArtistUncheckedCreateWithoutFandomInput = {
    id?: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: ArtistMessageUncheckedCreateNestedManyWithoutArtistInput
    selectedByUsers?: ArtistSelectionUncheckedCreateNestedManyWithoutArtistInput
  }

  export type ArtistCreateOrConnectWithoutFandomInput = {
    where: ArtistWhereUniqueInput
    create: XOR<ArtistCreateWithoutFandomInput, ArtistUncheckedCreateWithoutFandomInput>
  }

  export type ArtistCreateManyFandomInputEnvelope = {
    data: ArtistCreateManyFandomInput | ArtistCreateManyFandomInput[]
    skipDuplicates?: boolean
  }

  export type MembershipPlanCreateWithoutFandomInput = {
    id?: string
    name: string
    priceKRW: number
    billingCycle?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: SubscriptionCreateNestedManyWithoutMembershipPlanInput
  }

  export type MembershipPlanUncheckedCreateWithoutFandomInput = {
    id?: string
    name: string
    priceKRW: number
    billingCycle?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutMembershipPlanInput
  }

  export type MembershipPlanCreateOrConnectWithoutFandomInput = {
    where: MembershipPlanWhereUniqueInput
    create: XOR<MembershipPlanCreateWithoutFandomInput, MembershipPlanUncheckedCreateWithoutFandomInput>
  }

  export type MembershipPlanCreateManyFandomInputEnvelope = {
    data: MembershipPlanCreateManyFandomInput | MembershipPlanCreateManyFandomInput[]
    skipDuplicates?: boolean
  }

  export type CommunityPostCreateWithoutFandomInput = {
    id?: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    author: UserCreateNestedOneWithoutPostsInput
    comments?: CommunityCommentCreateNestedManyWithoutPostInput
  }

  export type CommunityPostUncheckedCreateWithoutFandomInput = {
    id?: string
    authorUserId: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutPostInput
  }

  export type CommunityPostCreateOrConnectWithoutFandomInput = {
    where: CommunityPostWhereUniqueInput
    create: XOR<CommunityPostCreateWithoutFandomInput, CommunityPostUncheckedCreateWithoutFandomInput>
  }

  export type CommunityPostCreateManyFandomInputEnvelope = {
    data: CommunityPostCreateManyFandomInput | CommunityPostCreateManyFandomInput[]
    skipDuplicates?: boolean
  }

  export type ArtistMessageCreateWithoutFandomInput = {
    id?: string
    title: string
    body: string
    sentAt?: Date | string
    artist: ArtistCreateNestedOneWithoutMessagesInput
    recipients?: MessageRecipientCreateNestedManyWithoutMessageInput
  }

  export type ArtistMessageUncheckedCreateWithoutFandomInput = {
    id?: string
    artistId: string
    title: string
    body: string
    sentAt?: Date | string
    recipients?: MessageRecipientUncheckedCreateNestedManyWithoutMessageInput
  }

  export type ArtistMessageCreateOrConnectWithoutFandomInput = {
    where: ArtistMessageWhereUniqueInput
    create: XOR<ArtistMessageCreateWithoutFandomInput, ArtistMessageUncheckedCreateWithoutFandomInput>
  }

  export type ArtistMessageCreateManyFandomInputEnvelope = {
    data: ArtistMessageCreateManyFandomInput | ArtistMessageCreateManyFandomInput[]
    skipDuplicates?: boolean
  }

  export type ArtistUpsertWithWhereUniqueWithoutFandomInput = {
    where: ArtistWhereUniqueInput
    update: XOR<ArtistUpdateWithoutFandomInput, ArtistUncheckedUpdateWithoutFandomInput>
    create: XOR<ArtistCreateWithoutFandomInput, ArtistUncheckedCreateWithoutFandomInput>
  }

  export type ArtistUpdateWithWhereUniqueWithoutFandomInput = {
    where: ArtistWhereUniqueInput
    data: XOR<ArtistUpdateWithoutFandomInput, ArtistUncheckedUpdateWithoutFandomInput>
  }

  export type ArtistUpdateManyWithWhereWithoutFandomInput = {
    where: ArtistScalarWhereInput
    data: XOR<ArtistUpdateManyMutationInput, ArtistUncheckedUpdateManyWithoutFandomInput>
  }

  export type ArtistScalarWhereInput = {
    AND?: ArtistScalarWhereInput | ArtistScalarWhereInput[]
    OR?: ArtistScalarWhereInput[]
    NOT?: ArtistScalarWhereInput | ArtistScalarWhereInput[]
    id?: StringFilter<"Artist"> | string
    fandomId?: StringFilter<"Artist"> | string
    displayName?: StringFilter<"Artist"> | string
    profileImageUrl?: StringNullableFilter<"Artist"> | string | null
    createdAt?: DateTimeFilter<"Artist"> | Date | string
    updatedAt?: DateTimeFilter<"Artist"> | Date | string
  }

  export type MembershipPlanUpsertWithWhereUniqueWithoutFandomInput = {
    where: MembershipPlanWhereUniqueInput
    update: XOR<MembershipPlanUpdateWithoutFandomInput, MembershipPlanUncheckedUpdateWithoutFandomInput>
    create: XOR<MembershipPlanCreateWithoutFandomInput, MembershipPlanUncheckedCreateWithoutFandomInput>
  }

  export type MembershipPlanUpdateWithWhereUniqueWithoutFandomInput = {
    where: MembershipPlanWhereUniqueInput
    data: XOR<MembershipPlanUpdateWithoutFandomInput, MembershipPlanUncheckedUpdateWithoutFandomInput>
  }

  export type MembershipPlanUpdateManyWithWhereWithoutFandomInput = {
    where: MembershipPlanScalarWhereInput
    data: XOR<MembershipPlanUpdateManyMutationInput, MembershipPlanUncheckedUpdateManyWithoutFandomInput>
  }

  export type MembershipPlanScalarWhereInput = {
    AND?: MembershipPlanScalarWhereInput | MembershipPlanScalarWhereInput[]
    OR?: MembershipPlanScalarWhereInput[]
    NOT?: MembershipPlanScalarWhereInput | MembershipPlanScalarWhereInput[]
    id?: StringFilter<"MembershipPlan"> | string
    fandomId?: StringFilter<"MembershipPlan"> | string
    name?: StringFilter<"MembershipPlan"> | string
    priceKRW?: IntFilter<"MembershipPlan"> | number
    billingCycle?: StringFilter<"MembershipPlan"> | string
    createdAt?: DateTimeFilter<"MembershipPlan"> | Date | string
    updatedAt?: DateTimeFilter<"MembershipPlan"> | Date | string
  }

  export type CommunityPostUpsertWithWhereUniqueWithoutFandomInput = {
    where: CommunityPostWhereUniqueInput
    update: XOR<CommunityPostUpdateWithoutFandomInput, CommunityPostUncheckedUpdateWithoutFandomInput>
    create: XOR<CommunityPostCreateWithoutFandomInput, CommunityPostUncheckedCreateWithoutFandomInput>
  }

  export type CommunityPostUpdateWithWhereUniqueWithoutFandomInput = {
    where: CommunityPostWhereUniqueInput
    data: XOR<CommunityPostUpdateWithoutFandomInput, CommunityPostUncheckedUpdateWithoutFandomInput>
  }

  export type CommunityPostUpdateManyWithWhereWithoutFandomInput = {
    where: CommunityPostScalarWhereInput
    data: XOR<CommunityPostUpdateManyMutationInput, CommunityPostUncheckedUpdateManyWithoutFandomInput>
  }

  export type CommunityPostScalarWhereInput = {
    AND?: CommunityPostScalarWhereInput | CommunityPostScalarWhereInput[]
    OR?: CommunityPostScalarWhereInput[]
    NOT?: CommunityPostScalarWhereInput | CommunityPostScalarWhereInput[]
    id?: StringFilter<"CommunityPost"> | string
    fandomId?: StringFilter<"CommunityPost"> | string
    authorUserId?: StringFilter<"CommunityPost"> | string
    body?: StringFilter<"CommunityPost"> | string
    mediaUrls?: StringNullableListFilter<"CommunityPost">
    likeCount?: IntFilter<"CommunityPost"> | number
    commentCount?: IntFilter<"CommunityPost"> | number
    createdAt?: DateTimeFilter<"CommunityPost"> | Date | string
    updatedAt?: DateTimeFilter<"CommunityPost"> | Date | string
  }

  export type ArtistMessageUpsertWithWhereUniqueWithoutFandomInput = {
    where: ArtistMessageWhereUniqueInput
    update: XOR<ArtistMessageUpdateWithoutFandomInput, ArtistMessageUncheckedUpdateWithoutFandomInput>
    create: XOR<ArtistMessageCreateWithoutFandomInput, ArtistMessageUncheckedCreateWithoutFandomInput>
  }

  export type ArtistMessageUpdateWithWhereUniqueWithoutFandomInput = {
    where: ArtistMessageWhereUniqueInput
    data: XOR<ArtistMessageUpdateWithoutFandomInput, ArtistMessageUncheckedUpdateWithoutFandomInput>
  }

  export type ArtistMessageUpdateManyWithWhereWithoutFandomInput = {
    where: ArtistMessageScalarWhereInput
    data: XOR<ArtistMessageUpdateManyMutationInput, ArtistMessageUncheckedUpdateManyWithoutFandomInput>
  }

  export type ArtistMessageScalarWhereInput = {
    AND?: ArtistMessageScalarWhereInput | ArtistMessageScalarWhereInput[]
    OR?: ArtistMessageScalarWhereInput[]
    NOT?: ArtistMessageScalarWhereInput | ArtistMessageScalarWhereInput[]
    id?: StringFilter<"ArtistMessage"> | string
    fandomId?: StringFilter<"ArtistMessage"> | string
    artistId?: StringFilter<"ArtistMessage"> | string
    title?: StringFilter<"ArtistMessage"> | string
    body?: StringFilter<"ArtistMessage"> | string
    sentAt?: DateTimeFilter<"ArtistMessage"> | Date | string
  }

  export type CommunityPostCreateWithoutAuthorInput = {
    id?: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    fandom: FandomCreateNestedOneWithoutPostsInput
    comments?: CommunityCommentCreateNestedManyWithoutPostInput
  }

  export type CommunityPostUncheckedCreateWithoutAuthorInput = {
    id?: string
    fandomId: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutPostInput
  }

  export type CommunityPostCreateOrConnectWithoutAuthorInput = {
    where: CommunityPostWhereUniqueInput
    create: XOR<CommunityPostCreateWithoutAuthorInput, CommunityPostUncheckedCreateWithoutAuthorInput>
  }

  export type CommunityPostCreateManyAuthorInputEnvelope = {
    data: CommunityPostCreateManyAuthorInput | CommunityPostCreateManyAuthorInput[]
    skipDuplicates?: boolean
  }

  export type CommunityCommentCreateWithoutAuthorInput = {
    id?: string
    body: string
    createdAt?: Date | string
    post: CommunityPostCreateNestedOneWithoutCommentsInput
  }

  export type CommunityCommentUncheckedCreateWithoutAuthorInput = {
    id?: string
    postId: string
    body: string
    createdAt?: Date | string
  }

  export type CommunityCommentCreateOrConnectWithoutAuthorInput = {
    where: CommunityCommentWhereUniqueInput
    create: XOR<CommunityCommentCreateWithoutAuthorInput, CommunityCommentUncheckedCreateWithoutAuthorInput>
  }

  export type CommunityCommentCreateManyAuthorInputEnvelope = {
    data: CommunityCommentCreateManyAuthorInput | CommunityCommentCreateManyAuthorInput[]
    skipDuplicates?: boolean
  }

  export type SubscriptionCreateWithoutUserInput = {
    id?: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    membershipPlan: MembershipPlanCreateNestedOneWithoutSubscriptionsInput
    payments?: PaymentCreateNestedManyWithoutSubscriptionInput
  }

  export type SubscriptionUncheckedCreateWithoutUserInput = {
    id?: string
    membershipPlanId: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: PaymentUncheckedCreateNestedManyWithoutSubscriptionInput
  }

  export type SubscriptionCreateOrConnectWithoutUserInput = {
    where: SubscriptionWhereUniqueInput
    create: XOR<SubscriptionCreateWithoutUserInput, SubscriptionUncheckedCreateWithoutUserInput>
  }

  export type SubscriptionCreateManyUserInputEnvelope = {
    data: SubscriptionCreateManyUserInput | SubscriptionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type PaymentCreateWithoutUserInput = {
    id?: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
    subscription: SubscriptionCreateNestedOneWithoutPaymentsInput
  }

  export type PaymentUncheckedCreateWithoutUserInput = {
    id?: string
    subscriptionId: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentCreateOrConnectWithoutUserInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutUserInput, PaymentUncheckedCreateWithoutUserInput>
  }

  export type PaymentCreateManyUserInputEnvelope = {
    data: PaymentCreateManyUserInput | PaymentCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ReportCreateWithoutReporterInput = {
    id?: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    actions?: ModerationActionCreateNestedManyWithoutReportInput
  }

  export type ReportUncheckedCreateWithoutReporterInput = {
    id?: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    actions?: ModerationActionUncheckedCreateNestedManyWithoutReportInput
  }

  export type ReportCreateOrConnectWithoutReporterInput = {
    where: ReportWhereUniqueInput
    create: XOR<ReportCreateWithoutReporterInput, ReportUncheckedCreateWithoutReporterInput>
  }

  export type ReportCreateManyReporterInputEnvelope = {
    data: ReportCreateManyReporterInput | ReportCreateManyReporterInput[]
    skipDuplicates?: boolean
  }

  export type ModerationActionCreateWithoutAdminUserInput = {
    id?: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
    report: ReportCreateNestedOneWithoutActionsInput
  }

  export type ModerationActionUncheckedCreateWithoutAdminUserInput = {
    id?: string
    reportId: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
  }

  export type ModerationActionCreateOrConnectWithoutAdminUserInput = {
    where: ModerationActionWhereUniqueInput
    create: XOR<ModerationActionCreateWithoutAdminUserInput, ModerationActionUncheckedCreateWithoutAdminUserInput>
  }

  export type ModerationActionCreateManyAdminUserInputEnvelope = {
    data: ModerationActionCreateManyAdminUserInput | ModerationActionCreateManyAdminUserInput[]
    skipDuplicates?: boolean
  }

  export type ArtistSelectionCreateWithoutUserInput = {
    id?: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
    artist: ArtistCreateNestedOneWithoutSelectedByUsersInput
  }

  export type ArtistSelectionUncheckedCreateWithoutUserInput = {
    id?: string
    artistId: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
  }

  export type ArtistSelectionCreateOrConnectWithoutUserInput = {
    where: ArtistSelectionWhereUniqueInput
    create: XOR<ArtistSelectionCreateWithoutUserInput, ArtistSelectionUncheckedCreateWithoutUserInput>
  }

  export type ArtistSelectionCreateManyUserInputEnvelope = {
    data: ArtistSelectionCreateManyUserInput | ArtistSelectionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type MessageRecipientCreateWithoutUserInput = {
    id?: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
    message: ArtistMessageCreateNestedOneWithoutRecipientsInput
  }

  export type MessageRecipientUncheckedCreateWithoutUserInput = {
    id?: string
    messageId: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
  }

  export type MessageRecipientCreateOrConnectWithoutUserInput = {
    where: MessageRecipientWhereUniqueInput
    create: XOR<MessageRecipientCreateWithoutUserInput, MessageRecipientUncheckedCreateWithoutUserInput>
  }

  export type MessageRecipientCreateManyUserInputEnvelope = {
    data: MessageRecipientCreateManyUserInput | MessageRecipientCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type CommunityPostUpsertWithWhereUniqueWithoutAuthorInput = {
    where: CommunityPostWhereUniqueInput
    update: XOR<CommunityPostUpdateWithoutAuthorInput, CommunityPostUncheckedUpdateWithoutAuthorInput>
    create: XOR<CommunityPostCreateWithoutAuthorInput, CommunityPostUncheckedCreateWithoutAuthorInput>
  }

  export type CommunityPostUpdateWithWhereUniqueWithoutAuthorInput = {
    where: CommunityPostWhereUniqueInput
    data: XOR<CommunityPostUpdateWithoutAuthorInput, CommunityPostUncheckedUpdateWithoutAuthorInput>
  }

  export type CommunityPostUpdateManyWithWhereWithoutAuthorInput = {
    where: CommunityPostScalarWhereInput
    data: XOR<CommunityPostUpdateManyMutationInput, CommunityPostUncheckedUpdateManyWithoutAuthorInput>
  }

  export type CommunityCommentUpsertWithWhereUniqueWithoutAuthorInput = {
    where: CommunityCommentWhereUniqueInput
    update: XOR<CommunityCommentUpdateWithoutAuthorInput, CommunityCommentUncheckedUpdateWithoutAuthorInput>
    create: XOR<CommunityCommentCreateWithoutAuthorInput, CommunityCommentUncheckedCreateWithoutAuthorInput>
  }

  export type CommunityCommentUpdateWithWhereUniqueWithoutAuthorInput = {
    where: CommunityCommentWhereUniqueInput
    data: XOR<CommunityCommentUpdateWithoutAuthorInput, CommunityCommentUncheckedUpdateWithoutAuthorInput>
  }

  export type CommunityCommentUpdateManyWithWhereWithoutAuthorInput = {
    where: CommunityCommentScalarWhereInput
    data: XOR<CommunityCommentUpdateManyMutationInput, CommunityCommentUncheckedUpdateManyWithoutAuthorInput>
  }

  export type CommunityCommentScalarWhereInput = {
    AND?: CommunityCommentScalarWhereInput | CommunityCommentScalarWhereInput[]
    OR?: CommunityCommentScalarWhereInput[]
    NOT?: CommunityCommentScalarWhereInput | CommunityCommentScalarWhereInput[]
    id?: StringFilter<"CommunityComment"> | string
    postId?: StringFilter<"CommunityComment"> | string
    authorUserId?: StringFilter<"CommunityComment"> | string
    body?: StringFilter<"CommunityComment"> | string
    createdAt?: DateTimeFilter<"CommunityComment"> | Date | string
  }

  export type SubscriptionUpsertWithWhereUniqueWithoutUserInput = {
    where: SubscriptionWhereUniqueInput
    update: XOR<SubscriptionUpdateWithoutUserInput, SubscriptionUncheckedUpdateWithoutUserInput>
    create: XOR<SubscriptionCreateWithoutUserInput, SubscriptionUncheckedCreateWithoutUserInput>
  }

  export type SubscriptionUpdateWithWhereUniqueWithoutUserInput = {
    where: SubscriptionWhereUniqueInput
    data: XOR<SubscriptionUpdateWithoutUserInput, SubscriptionUncheckedUpdateWithoutUserInput>
  }

  export type SubscriptionUpdateManyWithWhereWithoutUserInput = {
    where: SubscriptionScalarWhereInput
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyWithoutUserInput>
  }

  export type SubscriptionScalarWhereInput = {
    AND?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
    OR?: SubscriptionScalarWhereInput[]
    NOT?: SubscriptionScalarWhereInput | SubscriptionScalarWhereInput[]
    id?: StringFilter<"Subscription"> | string
    userId?: StringFilter<"Subscription"> | string
    membershipPlanId?: StringFilter<"Subscription"> | string
    status?: EnumSubscriptionStatusFilter<"Subscription"> | $Enums.SubscriptionStatus
    startedAt?: DateTimeFilter<"Subscription"> | Date | string
    endedAt?: DateTimeNullableFilter<"Subscription"> | Date | string | null
    createdAt?: DateTimeFilter<"Subscription"> | Date | string
    updatedAt?: DateTimeFilter<"Subscription"> | Date | string
  }

  export type PaymentUpsertWithWhereUniqueWithoutUserInput = {
    where: PaymentWhereUniqueInput
    update: XOR<PaymentUpdateWithoutUserInput, PaymentUncheckedUpdateWithoutUserInput>
    create: XOR<PaymentCreateWithoutUserInput, PaymentUncheckedCreateWithoutUserInput>
  }

  export type PaymentUpdateWithWhereUniqueWithoutUserInput = {
    where: PaymentWhereUniqueInput
    data: XOR<PaymentUpdateWithoutUserInput, PaymentUncheckedUpdateWithoutUserInput>
  }

  export type PaymentUpdateManyWithWhereWithoutUserInput = {
    where: PaymentScalarWhereInput
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyWithoutUserInput>
  }

  export type PaymentScalarWhereInput = {
    AND?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
    OR?: PaymentScalarWhereInput[]
    NOT?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
    id?: StringFilter<"Payment"> | string
    userId?: StringFilter<"Payment"> | string
    subscriptionId?: StringFilter<"Payment"> | string
    amountKRW?: IntFilter<"Payment"> | number
    provider?: StringFilter<"Payment"> | string
    status?: EnumPaymentStatusFilter<"Payment"> | $Enums.PaymentStatus
    paidAt?: DateTimeNullableFilter<"Payment"> | Date | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
  }

  export type ReportUpsertWithWhereUniqueWithoutReporterInput = {
    where: ReportWhereUniqueInput
    update: XOR<ReportUpdateWithoutReporterInput, ReportUncheckedUpdateWithoutReporterInput>
    create: XOR<ReportCreateWithoutReporterInput, ReportUncheckedCreateWithoutReporterInput>
  }

  export type ReportUpdateWithWhereUniqueWithoutReporterInput = {
    where: ReportWhereUniqueInput
    data: XOR<ReportUpdateWithoutReporterInput, ReportUncheckedUpdateWithoutReporterInput>
  }

  export type ReportUpdateManyWithWhereWithoutReporterInput = {
    where: ReportScalarWhereInput
    data: XOR<ReportUpdateManyMutationInput, ReportUncheckedUpdateManyWithoutReporterInput>
  }

  export type ReportScalarWhereInput = {
    AND?: ReportScalarWhereInput | ReportScalarWhereInput[]
    OR?: ReportScalarWhereInput[]
    NOT?: ReportScalarWhereInput | ReportScalarWhereInput[]
    id?: StringFilter<"Report"> | string
    reporterUserId?: StringFilter<"Report"> | string
    targetType?: EnumReportTargetTypeFilter<"Report"> | $Enums.ReportTargetType
    targetId?: StringFilter<"Report"> | string
    reason?: StringFilter<"Report"> | string
    status?: EnumReportStatusFilter<"Report"> | $Enums.ReportStatus
    createdAt?: DateTimeFilter<"Report"> | Date | string
  }

  export type ModerationActionUpsertWithWhereUniqueWithoutAdminUserInput = {
    where: ModerationActionWhereUniqueInput
    update: XOR<ModerationActionUpdateWithoutAdminUserInput, ModerationActionUncheckedUpdateWithoutAdminUserInput>
    create: XOR<ModerationActionCreateWithoutAdminUserInput, ModerationActionUncheckedCreateWithoutAdminUserInput>
  }

  export type ModerationActionUpdateWithWhereUniqueWithoutAdminUserInput = {
    where: ModerationActionWhereUniqueInput
    data: XOR<ModerationActionUpdateWithoutAdminUserInput, ModerationActionUncheckedUpdateWithoutAdminUserInput>
  }

  export type ModerationActionUpdateManyWithWhereWithoutAdminUserInput = {
    where: ModerationActionScalarWhereInput
    data: XOR<ModerationActionUpdateManyMutationInput, ModerationActionUncheckedUpdateManyWithoutAdminUserInput>
  }

  export type ModerationActionScalarWhereInput = {
    AND?: ModerationActionScalarWhereInput | ModerationActionScalarWhereInput[]
    OR?: ModerationActionScalarWhereInput[]
    NOT?: ModerationActionScalarWhereInput | ModerationActionScalarWhereInput[]
    id?: StringFilter<"ModerationAction"> | string
    reportId?: StringFilter<"ModerationAction"> | string
    adminUserId?: StringFilter<"ModerationAction"> | string
    actionType?: EnumModerationActionTypeFilter<"ModerationAction"> | $Enums.ModerationActionType
    note?: StringNullableFilter<"ModerationAction"> | string | null
    createdAt?: DateTimeFilter<"ModerationAction"> | Date | string
  }

  export type ArtistSelectionUpsertWithWhereUniqueWithoutUserInput = {
    where: ArtistSelectionWhereUniqueInput
    update: XOR<ArtistSelectionUpdateWithoutUserInput, ArtistSelectionUncheckedUpdateWithoutUserInput>
    create: XOR<ArtistSelectionCreateWithoutUserInput, ArtistSelectionUncheckedCreateWithoutUserInput>
  }

  export type ArtistSelectionUpdateWithWhereUniqueWithoutUserInput = {
    where: ArtistSelectionWhereUniqueInput
    data: XOR<ArtistSelectionUpdateWithoutUserInput, ArtistSelectionUncheckedUpdateWithoutUserInput>
  }

  export type ArtistSelectionUpdateManyWithWhereWithoutUserInput = {
    where: ArtistSelectionScalarWhereInput
    data: XOR<ArtistSelectionUpdateManyMutationInput, ArtistSelectionUncheckedUpdateManyWithoutUserInput>
  }

  export type ArtistSelectionScalarWhereInput = {
    AND?: ArtistSelectionScalarWhereInput | ArtistSelectionScalarWhereInput[]
    OR?: ArtistSelectionScalarWhereInput[]
    NOT?: ArtistSelectionScalarWhereInput | ArtistSelectionScalarWhereInput[]
    id?: StringFilter<"ArtistSelection"> | string
    userId?: StringFilter<"ArtistSelection"> | string
    artistId?: StringFilter<"ArtistSelection"> | string
    active?: BoolFilter<"ArtistSelection"> | boolean
    selectedAt?: DateTimeFilter<"ArtistSelection"> | Date | string
    endedAt?: DateTimeNullableFilter<"ArtistSelection"> | Date | string | null
  }

  export type MessageRecipientUpsertWithWhereUniqueWithoutUserInput = {
    where: MessageRecipientWhereUniqueInput
    update: XOR<MessageRecipientUpdateWithoutUserInput, MessageRecipientUncheckedUpdateWithoutUserInput>
    create: XOR<MessageRecipientCreateWithoutUserInput, MessageRecipientUncheckedCreateWithoutUserInput>
  }

  export type MessageRecipientUpdateWithWhereUniqueWithoutUserInput = {
    where: MessageRecipientWhereUniqueInput
    data: XOR<MessageRecipientUpdateWithoutUserInput, MessageRecipientUncheckedUpdateWithoutUserInput>
  }

  export type MessageRecipientUpdateManyWithWhereWithoutUserInput = {
    where: MessageRecipientScalarWhereInput
    data: XOR<MessageRecipientUpdateManyMutationInput, MessageRecipientUncheckedUpdateManyWithoutUserInput>
  }

  export type MessageRecipientScalarWhereInput = {
    AND?: MessageRecipientScalarWhereInput | MessageRecipientScalarWhereInput[]
    OR?: MessageRecipientScalarWhereInput[]
    NOT?: MessageRecipientScalarWhereInput | MessageRecipientScalarWhereInput[]
    id?: StringFilter<"MessageRecipient"> | string
    messageId?: StringFilter<"MessageRecipient"> | string
    userId?: StringFilter<"MessageRecipient"> | string
    deliveredAt?: DateTimeFilter<"MessageRecipient"> | Date | string
    readAt?: DateTimeNullableFilter<"MessageRecipient"> | Date | string | null
  }

  export type FandomCreateWithoutArtistsInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    plans?: MembershipPlanCreateNestedManyWithoutFandomInput
    posts?: CommunityPostCreateNestedManyWithoutFandomInput
    messages?: ArtistMessageCreateNestedManyWithoutFandomInput
  }

  export type FandomUncheckedCreateWithoutArtistsInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    plans?: MembershipPlanUncheckedCreateNestedManyWithoutFandomInput
    posts?: CommunityPostUncheckedCreateNestedManyWithoutFandomInput
    messages?: ArtistMessageUncheckedCreateNestedManyWithoutFandomInput
  }

  export type FandomCreateOrConnectWithoutArtistsInput = {
    where: FandomWhereUniqueInput
    create: XOR<FandomCreateWithoutArtistsInput, FandomUncheckedCreateWithoutArtistsInput>
  }

  export type ArtistMessageCreateWithoutArtistInput = {
    id?: string
    title: string
    body: string
    sentAt?: Date | string
    fandom: FandomCreateNestedOneWithoutMessagesInput
    recipients?: MessageRecipientCreateNestedManyWithoutMessageInput
  }

  export type ArtistMessageUncheckedCreateWithoutArtistInput = {
    id?: string
    fandomId: string
    title: string
    body: string
    sentAt?: Date | string
    recipients?: MessageRecipientUncheckedCreateNestedManyWithoutMessageInput
  }

  export type ArtistMessageCreateOrConnectWithoutArtistInput = {
    where: ArtistMessageWhereUniqueInput
    create: XOR<ArtistMessageCreateWithoutArtistInput, ArtistMessageUncheckedCreateWithoutArtistInput>
  }

  export type ArtistMessageCreateManyArtistInputEnvelope = {
    data: ArtistMessageCreateManyArtistInput | ArtistMessageCreateManyArtistInput[]
    skipDuplicates?: boolean
  }

  export type ArtistSelectionCreateWithoutArtistInput = {
    id?: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
    user: UserCreateNestedOneWithoutArtistSelectionsInput
  }

  export type ArtistSelectionUncheckedCreateWithoutArtistInput = {
    id?: string
    userId: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
  }

  export type ArtistSelectionCreateOrConnectWithoutArtistInput = {
    where: ArtistSelectionWhereUniqueInput
    create: XOR<ArtistSelectionCreateWithoutArtistInput, ArtistSelectionUncheckedCreateWithoutArtistInput>
  }

  export type ArtistSelectionCreateManyArtistInputEnvelope = {
    data: ArtistSelectionCreateManyArtistInput | ArtistSelectionCreateManyArtistInput[]
    skipDuplicates?: boolean
  }

  export type FandomUpsertWithoutArtistsInput = {
    update: XOR<FandomUpdateWithoutArtistsInput, FandomUncheckedUpdateWithoutArtistsInput>
    create: XOR<FandomCreateWithoutArtistsInput, FandomUncheckedCreateWithoutArtistsInput>
    where?: FandomWhereInput
  }

  export type FandomUpdateToOneWithWhereWithoutArtistsInput = {
    where?: FandomWhereInput
    data: XOR<FandomUpdateWithoutArtistsInput, FandomUncheckedUpdateWithoutArtistsInput>
  }

  export type FandomUpdateWithoutArtistsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plans?: MembershipPlanUpdateManyWithoutFandomNestedInput
    posts?: CommunityPostUpdateManyWithoutFandomNestedInput
    messages?: ArtistMessageUpdateManyWithoutFandomNestedInput
  }

  export type FandomUncheckedUpdateWithoutArtistsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plans?: MembershipPlanUncheckedUpdateManyWithoutFandomNestedInput
    posts?: CommunityPostUncheckedUpdateManyWithoutFandomNestedInput
    messages?: ArtistMessageUncheckedUpdateManyWithoutFandomNestedInput
  }

  export type ArtistMessageUpsertWithWhereUniqueWithoutArtistInput = {
    where: ArtistMessageWhereUniqueInput
    update: XOR<ArtistMessageUpdateWithoutArtistInput, ArtistMessageUncheckedUpdateWithoutArtistInput>
    create: XOR<ArtistMessageCreateWithoutArtistInput, ArtistMessageUncheckedCreateWithoutArtistInput>
  }

  export type ArtistMessageUpdateWithWhereUniqueWithoutArtistInput = {
    where: ArtistMessageWhereUniqueInput
    data: XOR<ArtistMessageUpdateWithoutArtistInput, ArtistMessageUncheckedUpdateWithoutArtistInput>
  }

  export type ArtistMessageUpdateManyWithWhereWithoutArtistInput = {
    where: ArtistMessageScalarWhereInput
    data: XOR<ArtistMessageUpdateManyMutationInput, ArtistMessageUncheckedUpdateManyWithoutArtistInput>
  }

  export type ArtistSelectionUpsertWithWhereUniqueWithoutArtistInput = {
    where: ArtistSelectionWhereUniqueInput
    update: XOR<ArtistSelectionUpdateWithoutArtistInput, ArtistSelectionUncheckedUpdateWithoutArtistInput>
    create: XOR<ArtistSelectionCreateWithoutArtistInput, ArtistSelectionUncheckedCreateWithoutArtistInput>
  }

  export type ArtistSelectionUpdateWithWhereUniqueWithoutArtistInput = {
    where: ArtistSelectionWhereUniqueInput
    data: XOR<ArtistSelectionUpdateWithoutArtistInput, ArtistSelectionUncheckedUpdateWithoutArtistInput>
  }

  export type ArtistSelectionUpdateManyWithWhereWithoutArtistInput = {
    where: ArtistSelectionScalarWhereInput
    data: XOR<ArtistSelectionUpdateManyMutationInput, ArtistSelectionUncheckedUpdateManyWithoutArtistInput>
  }

  export type FandomCreateWithoutPostsInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    artists?: ArtistCreateNestedManyWithoutFandomInput
    plans?: MembershipPlanCreateNestedManyWithoutFandomInput
    messages?: ArtistMessageCreateNestedManyWithoutFandomInput
  }

  export type FandomUncheckedCreateWithoutPostsInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    artists?: ArtistUncheckedCreateNestedManyWithoutFandomInput
    plans?: MembershipPlanUncheckedCreateNestedManyWithoutFandomInput
    messages?: ArtistMessageUncheckedCreateNestedManyWithoutFandomInput
  }

  export type FandomCreateOrConnectWithoutPostsInput = {
    where: FandomWhereUniqueInput
    create: XOR<FandomCreateWithoutPostsInput, FandomUncheckedCreateWithoutPostsInput>
  }

  export type UserCreateWithoutPostsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    comments?: CommunityCommentCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionCreateNestedManyWithoutUserInput
    payments?: PaymentCreateNestedManyWithoutUserInput
    reports?: ReportCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPostsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutUserInput
    payments?: PaymentUncheckedCreateNestedManyWithoutUserInput
    reports?: ReportUncheckedCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionUncheckedCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPostsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
  }

  export type CommunityCommentCreateWithoutPostInput = {
    id?: string
    body: string
    createdAt?: Date | string
    author: UserCreateNestedOneWithoutCommentsInput
  }

  export type CommunityCommentUncheckedCreateWithoutPostInput = {
    id?: string
    authorUserId: string
    body: string
    createdAt?: Date | string
  }

  export type CommunityCommentCreateOrConnectWithoutPostInput = {
    where: CommunityCommentWhereUniqueInput
    create: XOR<CommunityCommentCreateWithoutPostInput, CommunityCommentUncheckedCreateWithoutPostInput>
  }

  export type CommunityCommentCreateManyPostInputEnvelope = {
    data: CommunityCommentCreateManyPostInput | CommunityCommentCreateManyPostInput[]
    skipDuplicates?: boolean
  }

  export type FandomUpsertWithoutPostsInput = {
    update: XOR<FandomUpdateWithoutPostsInput, FandomUncheckedUpdateWithoutPostsInput>
    create: XOR<FandomCreateWithoutPostsInput, FandomUncheckedCreateWithoutPostsInput>
    where?: FandomWhereInput
  }

  export type FandomUpdateToOneWithWhereWithoutPostsInput = {
    where?: FandomWhereInput
    data: XOR<FandomUpdateWithoutPostsInput, FandomUncheckedUpdateWithoutPostsInput>
  }

  export type FandomUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artists?: ArtistUpdateManyWithoutFandomNestedInput
    plans?: MembershipPlanUpdateManyWithoutFandomNestedInput
    messages?: ArtistMessageUpdateManyWithoutFandomNestedInput
  }

  export type FandomUncheckedUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artists?: ArtistUncheckedUpdateManyWithoutFandomNestedInput
    plans?: MembershipPlanUncheckedUpdateManyWithoutFandomNestedInput
    messages?: ArtistMessageUncheckedUpdateManyWithoutFandomNestedInput
  }

  export type UserUpsertWithoutPostsInput = {
    update: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
    create: XOR<UserCreateWithoutPostsInput, UserUncheckedCreateWithoutPostsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPostsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPostsInput, UserUncheckedUpdateWithoutPostsInput>
  }

  export type UserUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    comments?: CommunityCommentUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutUserNestedInput
    payments?: PaymentUpdateManyWithoutUserNestedInput
    reports?: ReportUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPostsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    comments?: CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutUserNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutUserNestedInput
    reports?: ReportUncheckedUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUncheckedUpdateManyWithoutUserNestedInput
  }

  export type CommunityCommentUpsertWithWhereUniqueWithoutPostInput = {
    where: CommunityCommentWhereUniqueInput
    update: XOR<CommunityCommentUpdateWithoutPostInput, CommunityCommentUncheckedUpdateWithoutPostInput>
    create: XOR<CommunityCommentCreateWithoutPostInput, CommunityCommentUncheckedCreateWithoutPostInput>
  }

  export type CommunityCommentUpdateWithWhereUniqueWithoutPostInput = {
    where: CommunityCommentWhereUniqueInput
    data: XOR<CommunityCommentUpdateWithoutPostInput, CommunityCommentUncheckedUpdateWithoutPostInput>
  }

  export type CommunityCommentUpdateManyWithWhereWithoutPostInput = {
    where: CommunityCommentScalarWhereInput
    data: XOR<CommunityCommentUpdateManyMutationInput, CommunityCommentUncheckedUpdateManyWithoutPostInput>
  }

  export type CommunityPostCreateWithoutCommentsInput = {
    id?: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    fandom: FandomCreateNestedOneWithoutPostsInput
    author: UserCreateNestedOneWithoutPostsInput
  }

  export type CommunityPostUncheckedCreateWithoutCommentsInput = {
    id?: string
    fandomId: string
    authorUserId: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommunityPostCreateOrConnectWithoutCommentsInput = {
    where: CommunityPostWhereUniqueInput
    create: XOR<CommunityPostCreateWithoutCommentsInput, CommunityPostUncheckedCreateWithoutCommentsInput>
  }

  export type UserCreateWithoutCommentsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionCreateNestedManyWithoutUserInput
    payments?: PaymentCreateNestedManyWithoutUserInput
    reports?: ReportCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutCommentsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostUncheckedCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutUserInput
    payments?: PaymentUncheckedCreateNestedManyWithoutUserInput
    reports?: ReportUncheckedCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionUncheckedCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutCommentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCommentsInput, UserUncheckedCreateWithoutCommentsInput>
  }

  export type CommunityPostUpsertWithoutCommentsInput = {
    update: XOR<CommunityPostUpdateWithoutCommentsInput, CommunityPostUncheckedUpdateWithoutCommentsInput>
    create: XOR<CommunityPostCreateWithoutCommentsInput, CommunityPostUncheckedCreateWithoutCommentsInput>
    where?: CommunityPostWhereInput
  }

  export type CommunityPostUpdateToOneWithWhereWithoutCommentsInput = {
    where?: CommunityPostWhereInput
    data: XOR<CommunityPostUpdateWithoutCommentsInput, CommunityPostUncheckedUpdateWithoutCommentsInput>
  }

  export type CommunityPostUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutPostsNestedInput
    author?: UserUpdateOneRequiredWithoutPostsNestedInput
  }

  export type CommunityPostUncheckedUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpsertWithoutCommentsInput = {
    update: XOR<UserUpdateWithoutCommentsInput, UserUncheckedUpdateWithoutCommentsInput>
    create: XOR<UserCreateWithoutCommentsInput, UserUncheckedCreateWithoutCommentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCommentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCommentsInput, UserUncheckedUpdateWithoutCommentsInput>
  }

  export type UserUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutUserNestedInput
    payments?: PaymentUpdateManyWithoutUserNestedInput
    reports?: ReportUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutCommentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutUserNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutUserNestedInput
    reports?: ReportUncheckedUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUncheckedUpdateManyWithoutUserNestedInput
  }

  export type FandomCreateWithoutMessagesInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    artists?: ArtistCreateNestedManyWithoutFandomInput
    plans?: MembershipPlanCreateNestedManyWithoutFandomInput
    posts?: CommunityPostCreateNestedManyWithoutFandomInput
  }

  export type FandomUncheckedCreateWithoutMessagesInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    artists?: ArtistUncheckedCreateNestedManyWithoutFandomInput
    plans?: MembershipPlanUncheckedCreateNestedManyWithoutFandomInput
    posts?: CommunityPostUncheckedCreateNestedManyWithoutFandomInput
  }

  export type FandomCreateOrConnectWithoutMessagesInput = {
    where: FandomWhereUniqueInput
    create: XOR<FandomCreateWithoutMessagesInput, FandomUncheckedCreateWithoutMessagesInput>
  }

  export type ArtistCreateWithoutMessagesInput = {
    id?: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    fandom: FandomCreateNestedOneWithoutArtistsInput
    selectedByUsers?: ArtistSelectionCreateNestedManyWithoutArtistInput
  }

  export type ArtistUncheckedCreateWithoutMessagesInput = {
    id?: string
    fandomId: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    selectedByUsers?: ArtistSelectionUncheckedCreateNestedManyWithoutArtistInput
  }

  export type ArtistCreateOrConnectWithoutMessagesInput = {
    where: ArtistWhereUniqueInput
    create: XOR<ArtistCreateWithoutMessagesInput, ArtistUncheckedCreateWithoutMessagesInput>
  }

  export type MessageRecipientCreateWithoutMessageInput = {
    id?: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
    user: UserCreateNestedOneWithoutMessageRecipientsInput
  }

  export type MessageRecipientUncheckedCreateWithoutMessageInput = {
    id?: string
    userId: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
  }

  export type MessageRecipientCreateOrConnectWithoutMessageInput = {
    where: MessageRecipientWhereUniqueInput
    create: XOR<MessageRecipientCreateWithoutMessageInput, MessageRecipientUncheckedCreateWithoutMessageInput>
  }

  export type MessageRecipientCreateManyMessageInputEnvelope = {
    data: MessageRecipientCreateManyMessageInput | MessageRecipientCreateManyMessageInput[]
    skipDuplicates?: boolean
  }

  export type FandomUpsertWithoutMessagesInput = {
    update: XOR<FandomUpdateWithoutMessagesInput, FandomUncheckedUpdateWithoutMessagesInput>
    create: XOR<FandomCreateWithoutMessagesInput, FandomUncheckedCreateWithoutMessagesInput>
    where?: FandomWhereInput
  }

  export type FandomUpdateToOneWithWhereWithoutMessagesInput = {
    where?: FandomWhereInput
    data: XOR<FandomUpdateWithoutMessagesInput, FandomUncheckedUpdateWithoutMessagesInput>
  }

  export type FandomUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artists?: ArtistUpdateManyWithoutFandomNestedInput
    plans?: MembershipPlanUpdateManyWithoutFandomNestedInput
    posts?: CommunityPostUpdateManyWithoutFandomNestedInput
  }

  export type FandomUncheckedUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artists?: ArtistUncheckedUpdateManyWithoutFandomNestedInput
    plans?: MembershipPlanUncheckedUpdateManyWithoutFandomNestedInput
    posts?: CommunityPostUncheckedUpdateManyWithoutFandomNestedInput
  }

  export type ArtistUpsertWithoutMessagesInput = {
    update: XOR<ArtistUpdateWithoutMessagesInput, ArtistUncheckedUpdateWithoutMessagesInput>
    create: XOR<ArtistCreateWithoutMessagesInput, ArtistUncheckedCreateWithoutMessagesInput>
    where?: ArtistWhereInput
  }

  export type ArtistUpdateToOneWithWhereWithoutMessagesInput = {
    where?: ArtistWhereInput
    data: XOR<ArtistUpdateWithoutMessagesInput, ArtistUncheckedUpdateWithoutMessagesInput>
  }

  export type ArtistUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutArtistsNestedInput
    selectedByUsers?: ArtistSelectionUpdateManyWithoutArtistNestedInput
  }

  export type ArtistUncheckedUpdateWithoutMessagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    selectedByUsers?: ArtistSelectionUncheckedUpdateManyWithoutArtistNestedInput
  }

  export type MessageRecipientUpsertWithWhereUniqueWithoutMessageInput = {
    where: MessageRecipientWhereUniqueInput
    update: XOR<MessageRecipientUpdateWithoutMessageInput, MessageRecipientUncheckedUpdateWithoutMessageInput>
    create: XOR<MessageRecipientCreateWithoutMessageInput, MessageRecipientUncheckedCreateWithoutMessageInput>
  }

  export type MessageRecipientUpdateWithWhereUniqueWithoutMessageInput = {
    where: MessageRecipientWhereUniqueInput
    data: XOR<MessageRecipientUpdateWithoutMessageInput, MessageRecipientUncheckedUpdateWithoutMessageInput>
  }

  export type MessageRecipientUpdateManyWithWhereWithoutMessageInput = {
    where: MessageRecipientScalarWhereInput
    data: XOR<MessageRecipientUpdateManyMutationInput, MessageRecipientUncheckedUpdateManyWithoutMessageInput>
  }

  export type FandomCreateWithoutPlansInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    artists?: ArtistCreateNestedManyWithoutFandomInput
    posts?: CommunityPostCreateNestedManyWithoutFandomInput
    messages?: ArtistMessageCreateNestedManyWithoutFandomInput
  }

  export type FandomUncheckedCreateWithoutPlansInput = {
    id?: string
    name: string
    locale: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    artists?: ArtistUncheckedCreateNestedManyWithoutFandomInput
    posts?: CommunityPostUncheckedCreateNestedManyWithoutFandomInput
    messages?: ArtistMessageUncheckedCreateNestedManyWithoutFandomInput
  }

  export type FandomCreateOrConnectWithoutPlansInput = {
    where: FandomWhereUniqueInput
    create: XOR<FandomCreateWithoutPlansInput, FandomUncheckedCreateWithoutPlansInput>
  }

  export type SubscriptionCreateWithoutMembershipPlanInput = {
    id?: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutSubscriptionsInput
    payments?: PaymentCreateNestedManyWithoutSubscriptionInput
  }

  export type SubscriptionUncheckedCreateWithoutMembershipPlanInput = {
    id?: string
    userId: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    payments?: PaymentUncheckedCreateNestedManyWithoutSubscriptionInput
  }

  export type SubscriptionCreateOrConnectWithoutMembershipPlanInput = {
    where: SubscriptionWhereUniqueInput
    create: XOR<SubscriptionCreateWithoutMembershipPlanInput, SubscriptionUncheckedCreateWithoutMembershipPlanInput>
  }

  export type SubscriptionCreateManyMembershipPlanInputEnvelope = {
    data: SubscriptionCreateManyMembershipPlanInput | SubscriptionCreateManyMembershipPlanInput[]
    skipDuplicates?: boolean
  }

  export type FandomUpsertWithoutPlansInput = {
    update: XOR<FandomUpdateWithoutPlansInput, FandomUncheckedUpdateWithoutPlansInput>
    create: XOR<FandomCreateWithoutPlansInput, FandomUncheckedCreateWithoutPlansInput>
    where?: FandomWhereInput
  }

  export type FandomUpdateToOneWithWhereWithoutPlansInput = {
    where?: FandomWhereInput
    data: XOR<FandomUpdateWithoutPlansInput, FandomUncheckedUpdateWithoutPlansInput>
  }

  export type FandomUpdateWithoutPlansInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artists?: ArtistUpdateManyWithoutFandomNestedInput
    posts?: CommunityPostUpdateManyWithoutFandomNestedInput
    messages?: ArtistMessageUpdateManyWithoutFandomNestedInput
  }

  export type FandomUncheckedUpdateWithoutPlansInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artists?: ArtistUncheckedUpdateManyWithoutFandomNestedInput
    posts?: CommunityPostUncheckedUpdateManyWithoutFandomNestedInput
    messages?: ArtistMessageUncheckedUpdateManyWithoutFandomNestedInput
  }

  export type SubscriptionUpsertWithWhereUniqueWithoutMembershipPlanInput = {
    where: SubscriptionWhereUniqueInput
    update: XOR<SubscriptionUpdateWithoutMembershipPlanInput, SubscriptionUncheckedUpdateWithoutMembershipPlanInput>
    create: XOR<SubscriptionCreateWithoutMembershipPlanInput, SubscriptionUncheckedCreateWithoutMembershipPlanInput>
  }

  export type SubscriptionUpdateWithWhereUniqueWithoutMembershipPlanInput = {
    where: SubscriptionWhereUniqueInput
    data: XOR<SubscriptionUpdateWithoutMembershipPlanInput, SubscriptionUncheckedUpdateWithoutMembershipPlanInput>
  }

  export type SubscriptionUpdateManyWithWhereWithoutMembershipPlanInput = {
    where: SubscriptionScalarWhereInput
    data: XOR<SubscriptionUpdateManyMutationInput, SubscriptionUncheckedUpdateManyWithoutMembershipPlanInput>
  }

  export type UserCreateWithoutSubscriptionsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentCreateNestedManyWithoutAuthorInput
    payments?: PaymentCreateNestedManyWithoutUserInput
    reports?: ReportCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSubscriptionsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostUncheckedCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput
    payments?: PaymentUncheckedCreateNestedManyWithoutUserInput
    reports?: ReportUncheckedCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionUncheckedCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSubscriptionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSubscriptionsInput, UserUncheckedCreateWithoutSubscriptionsInput>
  }

  export type MembershipPlanCreateWithoutSubscriptionsInput = {
    id?: string
    name: string
    priceKRW: number
    billingCycle?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    fandom: FandomCreateNestedOneWithoutPlansInput
  }

  export type MembershipPlanUncheckedCreateWithoutSubscriptionsInput = {
    id?: string
    fandomId: string
    name: string
    priceKRW: number
    billingCycle?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MembershipPlanCreateOrConnectWithoutSubscriptionsInput = {
    where: MembershipPlanWhereUniqueInput
    create: XOR<MembershipPlanCreateWithoutSubscriptionsInput, MembershipPlanUncheckedCreateWithoutSubscriptionsInput>
  }

  export type PaymentCreateWithoutSubscriptionInput = {
    id?: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutPaymentsInput
  }

  export type PaymentUncheckedCreateWithoutSubscriptionInput = {
    id?: string
    userId: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentCreateOrConnectWithoutSubscriptionInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutSubscriptionInput, PaymentUncheckedCreateWithoutSubscriptionInput>
  }

  export type PaymentCreateManySubscriptionInputEnvelope = {
    data: PaymentCreateManySubscriptionInput | PaymentCreateManySubscriptionInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutSubscriptionsInput = {
    update: XOR<UserUpdateWithoutSubscriptionsInput, UserUncheckedUpdateWithoutSubscriptionsInput>
    create: XOR<UserCreateWithoutSubscriptionsInput, UserUncheckedCreateWithoutSubscriptionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSubscriptionsInput, UserUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type UserUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUpdateManyWithoutAuthorNestedInput
    payments?: PaymentUpdateManyWithoutUserNestedInput
    reports?: ReportUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutUserNestedInput
    reports?: ReportUncheckedUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUncheckedUpdateManyWithoutUserNestedInput
  }

  export type MembershipPlanUpsertWithoutSubscriptionsInput = {
    update: XOR<MembershipPlanUpdateWithoutSubscriptionsInput, MembershipPlanUncheckedUpdateWithoutSubscriptionsInput>
    create: XOR<MembershipPlanCreateWithoutSubscriptionsInput, MembershipPlanUncheckedCreateWithoutSubscriptionsInput>
    where?: MembershipPlanWhereInput
  }

  export type MembershipPlanUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: MembershipPlanWhereInput
    data: XOR<MembershipPlanUpdateWithoutSubscriptionsInput, MembershipPlanUncheckedUpdateWithoutSubscriptionsInput>
  }

  export type MembershipPlanUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutPlansNestedInput
  }

  export type MembershipPlanUncheckedUpdateWithoutSubscriptionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUpsertWithWhereUniqueWithoutSubscriptionInput = {
    where: PaymentWhereUniqueInput
    update: XOR<PaymentUpdateWithoutSubscriptionInput, PaymentUncheckedUpdateWithoutSubscriptionInput>
    create: XOR<PaymentCreateWithoutSubscriptionInput, PaymentUncheckedCreateWithoutSubscriptionInput>
  }

  export type PaymentUpdateWithWhereUniqueWithoutSubscriptionInput = {
    where: PaymentWhereUniqueInput
    data: XOR<PaymentUpdateWithoutSubscriptionInput, PaymentUncheckedUpdateWithoutSubscriptionInput>
  }

  export type PaymentUpdateManyWithWhereWithoutSubscriptionInput = {
    where: PaymentScalarWhereInput
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyWithoutSubscriptionInput>
  }

  export type UserCreateWithoutPaymentsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionCreateNestedManyWithoutUserInput
    reports?: ReportCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPaymentsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostUncheckedCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutUserInput
    reports?: ReportUncheckedCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionUncheckedCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPaymentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPaymentsInput, UserUncheckedCreateWithoutPaymentsInput>
  }

  export type SubscriptionCreateWithoutPaymentsInput = {
    id?: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutSubscriptionsInput
    membershipPlan: MembershipPlanCreateNestedOneWithoutSubscriptionsInput
  }

  export type SubscriptionUncheckedCreateWithoutPaymentsInput = {
    id?: string
    userId: string
    membershipPlanId: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionCreateOrConnectWithoutPaymentsInput = {
    where: SubscriptionWhereUniqueInput
    create: XOR<SubscriptionCreateWithoutPaymentsInput, SubscriptionUncheckedCreateWithoutPaymentsInput>
  }

  export type UserUpsertWithoutPaymentsInput = {
    update: XOR<UserUpdateWithoutPaymentsInput, UserUncheckedUpdateWithoutPaymentsInput>
    create: XOR<UserCreateWithoutPaymentsInput, UserUncheckedCreateWithoutPaymentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPaymentsInput, UserUncheckedUpdateWithoutPaymentsInput>
  }

  export type UserUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutUserNestedInput
    reports?: ReportUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutUserNestedInput
    reports?: ReportUncheckedUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUncheckedUpdateManyWithoutUserNestedInput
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
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSubscriptionsNestedInput
    membershipPlan?: MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput
  }

  export type SubscriptionUncheckedUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    membershipPlanId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateWithoutReportsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionCreateNestedManyWithoutUserInput
    payments?: PaymentCreateNestedManyWithoutUserInput
    moderationActions?: ModerationActionCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutReportsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostUncheckedCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutUserInput
    payments?: PaymentUncheckedCreateNestedManyWithoutUserInput
    moderationActions?: ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionUncheckedCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutReportsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutReportsInput, UserUncheckedCreateWithoutReportsInput>
  }

  export type ModerationActionCreateWithoutReportInput = {
    id?: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
    adminUser: UserCreateNestedOneWithoutModerationActionsInput
  }

  export type ModerationActionUncheckedCreateWithoutReportInput = {
    id?: string
    adminUserId: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
  }

  export type ModerationActionCreateOrConnectWithoutReportInput = {
    where: ModerationActionWhereUniqueInput
    create: XOR<ModerationActionCreateWithoutReportInput, ModerationActionUncheckedCreateWithoutReportInput>
  }

  export type ModerationActionCreateManyReportInputEnvelope = {
    data: ModerationActionCreateManyReportInput | ModerationActionCreateManyReportInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutReportsInput = {
    update: XOR<UserUpdateWithoutReportsInput, UserUncheckedUpdateWithoutReportsInput>
    create: XOR<UserCreateWithoutReportsInput, UserUncheckedCreateWithoutReportsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutReportsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutReportsInput, UserUncheckedUpdateWithoutReportsInput>
  }

  export type UserUpdateWithoutReportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutUserNestedInput
    payments?: PaymentUpdateManyWithoutUserNestedInput
    moderationActions?: ModerationActionUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutReportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutUserNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutUserNestedInput
    moderationActions?: ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ModerationActionUpsertWithWhereUniqueWithoutReportInput = {
    where: ModerationActionWhereUniqueInput
    update: XOR<ModerationActionUpdateWithoutReportInput, ModerationActionUncheckedUpdateWithoutReportInput>
    create: XOR<ModerationActionCreateWithoutReportInput, ModerationActionUncheckedCreateWithoutReportInput>
  }

  export type ModerationActionUpdateWithWhereUniqueWithoutReportInput = {
    where: ModerationActionWhereUniqueInput
    data: XOR<ModerationActionUpdateWithoutReportInput, ModerationActionUncheckedUpdateWithoutReportInput>
  }

  export type ModerationActionUpdateManyWithWhereWithoutReportInput = {
    where: ModerationActionScalarWhereInput
    data: XOR<ModerationActionUpdateManyMutationInput, ModerationActionUncheckedUpdateManyWithoutReportInput>
  }

  export type ReportCreateWithoutActionsInput = {
    id?: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
    reporter: UserCreateNestedOneWithoutReportsInput
  }

  export type ReportUncheckedCreateWithoutActionsInput = {
    id?: string
    reporterUserId: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type ReportCreateOrConnectWithoutActionsInput = {
    where: ReportWhereUniqueInput
    create: XOR<ReportCreateWithoutActionsInput, ReportUncheckedCreateWithoutActionsInput>
  }

  export type UserCreateWithoutModerationActionsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionCreateNestedManyWithoutUserInput
    payments?: PaymentCreateNestedManyWithoutUserInput
    reports?: ReportCreateNestedManyWithoutReporterInput
    artistSelections?: ArtistSelectionCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutModerationActionsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostUncheckedCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutUserInput
    payments?: PaymentUncheckedCreateNestedManyWithoutUserInput
    reports?: ReportUncheckedCreateNestedManyWithoutReporterInput
    artistSelections?: ArtistSelectionUncheckedCreateNestedManyWithoutUserInput
    messageRecipients?: MessageRecipientUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutModerationActionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutModerationActionsInput, UserUncheckedCreateWithoutModerationActionsInput>
  }

  export type ReportUpsertWithoutActionsInput = {
    update: XOR<ReportUpdateWithoutActionsInput, ReportUncheckedUpdateWithoutActionsInput>
    create: XOR<ReportCreateWithoutActionsInput, ReportUncheckedCreateWithoutActionsInput>
    where?: ReportWhereInput
  }

  export type ReportUpdateToOneWithWhereWithoutActionsInput = {
    where?: ReportWhereInput
    data: XOR<ReportUpdateWithoutActionsInput, ReportUncheckedUpdateWithoutActionsInput>
  }

  export type ReportUpdateWithoutActionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    reporter?: UserUpdateOneRequiredWithoutReportsNestedInput
  }

  export type ReportUncheckedUpdateWithoutActionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    reporterUserId?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpsertWithoutModerationActionsInput = {
    update: XOR<UserUpdateWithoutModerationActionsInput, UserUncheckedUpdateWithoutModerationActionsInput>
    create: XOR<UserCreateWithoutModerationActionsInput, UserUncheckedCreateWithoutModerationActionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutModerationActionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutModerationActionsInput, UserUncheckedUpdateWithoutModerationActionsInput>
  }

  export type UserUpdateWithoutModerationActionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutUserNestedInput
    payments?: PaymentUpdateManyWithoutUserNestedInput
    reports?: ReportUpdateManyWithoutReporterNestedInput
    artistSelections?: ArtistSelectionUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutModerationActionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutUserNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutUserNestedInput
    reports?: ReportUncheckedUpdateManyWithoutReporterNestedInput
    artistSelections?: ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput
    messageRecipients?: MessageRecipientUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutArtistSelectionsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionCreateNestedManyWithoutUserInput
    payments?: PaymentCreateNestedManyWithoutUserInput
    reports?: ReportCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionCreateNestedManyWithoutAdminUserInput
    messageRecipients?: MessageRecipientCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutArtistSelectionsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostUncheckedCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutUserInput
    payments?: PaymentUncheckedCreateNestedManyWithoutUserInput
    reports?: ReportUncheckedCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput
    messageRecipients?: MessageRecipientUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutArtistSelectionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutArtistSelectionsInput, UserUncheckedCreateWithoutArtistSelectionsInput>
  }

  export type ArtistCreateWithoutSelectedByUsersInput = {
    id?: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    fandom: FandomCreateNestedOneWithoutArtistsInput
    messages?: ArtistMessageCreateNestedManyWithoutArtistInput
  }

  export type ArtistUncheckedCreateWithoutSelectedByUsersInput = {
    id?: string
    fandomId: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    messages?: ArtistMessageUncheckedCreateNestedManyWithoutArtistInput
  }

  export type ArtistCreateOrConnectWithoutSelectedByUsersInput = {
    where: ArtistWhereUniqueInput
    create: XOR<ArtistCreateWithoutSelectedByUsersInput, ArtistUncheckedCreateWithoutSelectedByUsersInput>
  }

  export type UserUpsertWithoutArtistSelectionsInput = {
    update: XOR<UserUpdateWithoutArtistSelectionsInput, UserUncheckedUpdateWithoutArtistSelectionsInput>
    create: XOR<UserCreateWithoutArtistSelectionsInput, UserUncheckedCreateWithoutArtistSelectionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutArtistSelectionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutArtistSelectionsInput, UserUncheckedUpdateWithoutArtistSelectionsInput>
  }

  export type UserUpdateWithoutArtistSelectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutUserNestedInput
    payments?: PaymentUpdateManyWithoutUserNestedInput
    reports?: ReportUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUpdateManyWithoutAdminUserNestedInput
    messageRecipients?: MessageRecipientUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutArtistSelectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutUserNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutUserNestedInput
    reports?: ReportUncheckedUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput
    messageRecipients?: MessageRecipientUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ArtistUpsertWithoutSelectedByUsersInput = {
    update: XOR<ArtistUpdateWithoutSelectedByUsersInput, ArtistUncheckedUpdateWithoutSelectedByUsersInput>
    create: XOR<ArtistCreateWithoutSelectedByUsersInput, ArtistUncheckedCreateWithoutSelectedByUsersInput>
    where?: ArtistWhereInput
  }

  export type ArtistUpdateToOneWithWhereWithoutSelectedByUsersInput = {
    where?: ArtistWhereInput
    data: XOR<ArtistUpdateWithoutSelectedByUsersInput, ArtistUncheckedUpdateWithoutSelectedByUsersInput>
  }

  export type ArtistUpdateWithoutSelectedByUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutArtistsNestedInput
    messages?: ArtistMessageUpdateManyWithoutArtistNestedInput
  }

  export type ArtistUncheckedUpdateWithoutSelectedByUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: ArtistMessageUncheckedUpdateManyWithoutArtistNestedInput
  }

  export type ArtistMessageCreateWithoutRecipientsInput = {
    id?: string
    title: string
    body: string
    sentAt?: Date | string
    fandom: FandomCreateNestedOneWithoutMessagesInput
    artist: ArtistCreateNestedOneWithoutMessagesInput
  }

  export type ArtistMessageUncheckedCreateWithoutRecipientsInput = {
    id?: string
    fandomId: string
    artistId: string
    title: string
    body: string
    sentAt?: Date | string
  }

  export type ArtistMessageCreateOrConnectWithoutRecipientsInput = {
    where: ArtistMessageWhereUniqueInput
    create: XOR<ArtistMessageCreateWithoutRecipientsInput, ArtistMessageUncheckedCreateWithoutRecipientsInput>
  }

  export type UserCreateWithoutMessageRecipientsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionCreateNestedManyWithoutUserInput
    payments?: PaymentCreateNestedManyWithoutUserInput
    reports?: ReportCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutMessageRecipientsInput = {
    id?: string
    email: string
    nickname: string
    countryCode?: string | null
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    posts?: CommunityPostUncheckedCreateNestedManyWithoutAuthorInput
    comments?: CommunityCommentUncheckedCreateNestedManyWithoutAuthorInput
    subscriptions?: SubscriptionUncheckedCreateNestedManyWithoutUserInput
    payments?: PaymentUncheckedCreateNestedManyWithoutUserInput
    reports?: ReportUncheckedCreateNestedManyWithoutReporterInput
    moderationActions?: ModerationActionUncheckedCreateNestedManyWithoutAdminUserInput
    artistSelections?: ArtistSelectionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutMessageRecipientsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutMessageRecipientsInput, UserUncheckedCreateWithoutMessageRecipientsInput>
  }

  export type ArtistMessageUpsertWithoutRecipientsInput = {
    update: XOR<ArtistMessageUpdateWithoutRecipientsInput, ArtistMessageUncheckedUpdateWithoutRecipientsInput>
    create: XOR<ArtistMessageCreateWithoutRecipientsInput, ArtistMessageUncheckedCreateWithoutRecipientsInput>
    where?: ArtistMessageWhereInput
  }

  export type ArtistMessageUpdateToOneWithWhereWithoutRecipientsInput = {
    where?: ArtistMessageWhereInput
    data: XOR<ArtistMessageUpdateWithoutRecipientsInput, ArtistMessageUncheckedUpdateWithoutRecipientsInput>
  }

  export type ArtistMessageUpdateWithoutRecipientsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutMessagesNestedInput
    artist?: ArtistUpdateOneRequiredWithoutMessagesNestedInput
  }

  export type ArtistMessageUncheckedUpdateWithoutRecipientsInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpsertWithoutMessageRecipientsInput = {
    update: XOR<UserUpdateWithoutMessageRecipientsInput, UserUncheckedUpdateWithoutMessageRecipientsInput>
    create: XOR<UserCreateWithoutMessageRecipientsInput, UserUncheckedCreateWithoutMessageRecipientsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutMessageRecipientsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutMessageRecipientsInput, UserUncheckedUpdateWithoutMessageRecipientsInput>
  }

  export type UserUpdateWithoutMessageRecipientsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUpdateManyWithoutUserNestedInput
    payments?: PaymentUpdateManyWithoutUserNestedInput
    reports?: ReportUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutMessageRecipientsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    nickname?: StringFieldUpdateOperationsInput | string
    countryCode?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    posts?: CommunityPostUncheckedUpdateManyWithoutAuthorNestedInput
    comments?: CommunityCommentUncheckedUpdateManyWithoutAuthorNestedInput
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutUserNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutUserNestedInput
    reports?: ReportUncheckedUpdateManyWithoutReporterNestedInput
    moderationActions?: ModerationActionUncheckedUpdateManyWithoutAdminUserNestedInput
    artistSelections?: ArtistSelectionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type ArtistCreateManyFandomInput = {
    id?: string
    displayName: string
    profileImageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MembershipPlanCreateManyFandomInput = {
    id?: string
    name: string
    priceKRW: number
    billingCycle?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommunityPostCreateManyFandomInput = {
    id?: string
    authorUserId: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ArtistMessageCreateManyFandomInput = {
    id?: string
    artistId: string
    title: string
    body: string
    sentAt?: Date | string
  }

  export type ArtistUpdateWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: ArtistMessageUpdateManyWithoutArtistNestedInput
    selectedByUsers?: ArtistSelectionUpdateManyWithoutArtistNestedInput
  }

  export type ArtistUncheckedUpdateWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: ArtistMessageUncheckedUpdateManyWithoutArtistNestedInput
    selectedByUsers?: ArtistSelectionUncheckedUpdateManyWithoutArtistNestedInput
  }

  export type ArtistUncheckedUpdateManyWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    displayName?: StringFieldUpdateOperationsInput | string
    profileImageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MembershipPlanUpdateWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: SubscriptionUpdateManyWithoutMembershipPlanNestedInput
  }

  export type MembershipPlanUncheckedUpdateWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscriptions?: SubscriptionUncheckedUpdateManyWithoutMembershipPlanNestedInput
  }

  export type MembershipPlanUncheckedUpdateManyWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    priceKRW?: IntFieldUpdateOperationsInput | number
    billingCycle?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityPostUpdateWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: UserUpdateOneRequiredWithoutPostsNestedInput
    comments?: CommunityCommentUpdateManyWithoutPostNestedInput
  }

  export type CommunityPostUncheckedUpdateWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    comments?: CommunityCommentUncheckedUpdateManyWithoutPostNestedInput
  }

  export type CommunityPostUncheckedUpdateManyWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtistMessageUpdateWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    artist?: ArtistUpdateOneRequiredWithoutMessagesNestedInput
    recipients?: MessageRecipientUpdateManyWithoutMessageNestedInput
  }

  export type ArtistMessageUncheckedUpdateWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recipients?: MessageRecipientUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type ArtistMessageUncheckedUpdateManyWithoutFandomInput = {
    id?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityPostCreateManyAuthorInput = {
    id?: string
    fandomId: string
    body: string
    mediaUrls?: CommunityPostCreatemediaUrlsInput | string[]
    likeCount?: number
    commentCount?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CommunityCommentCreateManyAuthorInput = {
    id?: string
    postId: string
    body: string
    createdAt?: Date | string
  }

  export type SubscriptionCreateManyUserInput = {
    id?: string
    membershipPlanId: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PaymentCreateManyUserInput = {
    id?: string
    subscriptionId: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
  }

  export type ReportCreateManyReporterInput = {
    id?: string
    targetType: $Enums.ReportTargetType
    targetId: string
    reason: string
    status?: $Enums.ReportStatus
    createdAt?: Date | string
  }

  export type ModerationActionCreateManyAdminUserInput = {
    id?: string
    reportId: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
  }

  export type ArtistSelectionCreateManyUserInput = {
    id?: string
    artistId: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
  }

  export type MessageRecipientCreateManyUserInput = {
    id?: string
    messageId: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
  }

  export type CommunityPostUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutPostsNestedInput
    comments?: CommunityCommentUpdateManyWithoutPostNestedInput
  }

  export type CommunityPostUncheckedUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    comments?: CommunityCommentUncheckedUpdateManyWithoutPostNestedInput
  }

  export type CommunityPostUncheckedUpdateManyWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    mediaUrls?: CommunityPostUpdatemediaUrlsInput | string[]
    likeCount?: IntFieldUpdateOperationsInput | number
    commentCount?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityCommentUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    post?: CommunityPostUpdateOneRequiredWithoutCommentsNestedInput
  }

  export type CommunityCommentUncheckedUpdateWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityCommentUncheckedUpdateManyWithoutAuthorInput = {
    id?: StringFieldUpdateOperationsInput | string
    postId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SubscriptionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    membershipPlan?: MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput
    payments?: PaymentUpdateManyWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    membershipPlanId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    membershipPlanId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    subscription?: SubscriptionUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type PaymentUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionId?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    subscriptionId?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReportUpdateWithoutReporterInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    actions?: ModerationActionUpdateManyWithoutReportNestedInput
  }

  export type ReportUncheckedUpdateWithoutReporterInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    actions?: ModerationActionUncheckedUpdateManyWithoutReportNestedInput
  }

  export type ReportUncheckedUpdateManyWithoutReporterInput = {
    id?: StringFieldUpdateOperationsInput | string
    targetType?: EnumReportTargetTypeFieldUpdateOperationsInput | $Enums.ReportTargetType
    targetId?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    status?: EnumReportStatusFieldUpdateOperationsInput | $Enums.ReportStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModerationActionUpdateWithoutAdminUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    report?: ReportUpdateOneRequiredWithoutActionsNestedInput
  }

  export type ModerationActionUncheckedUpdateWithoutAdminUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModerationActionUncheckedUpdateManyWithoutAdminUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtistSelectionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    artist?: ArtistUpdateOneRequiredWithoutSelectedByUsersNestedInput
  }

  export type ArtistSelectionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ArtistSelectionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    artistId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MessageRecipientUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    message?: ArtistMessageUpdateOneRequiredWithoutRecipientsNestedInput
  }

  export type MessageRecipientUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MessageRecipientUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    messageId?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ArtistMessageCreateManyArtistInput = {
    id?: string
    fandomId: string
    title: string
    body: string
    sentAt?: Date | string
  }

  export type ArtistSelectionCreateManyArtistInput = {
    id?: string
    userId: string
    active?: boolean
    selectedAt?: Date | string
    endedAt?: Date | string | null
  }

  export type ArtistMessageUpdateWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fandom?: FandomUpdateOneRequiredWithoutMessagesNestedInput
    recipients?: MessageRecipientUpdateManyWithoutMessageNestedInput
  }

  export type ArtistMessageUncheckedUpdateWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
    recipients?: MessageRecipientUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type ArtistMessageUncheckedUpdateManyWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    fandomId?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    sentAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArtistSelectionUpdateWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutArtistSelectionsNestedInput
  }

  export type ArtistSelectionUncheckedUpdateWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ArtistSelectionUncheckedUpdateManyWithoutArtistInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    selectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CommunityCommentCreateManyPostInput = {
    id?: string
    authorUserId: string
    body: string
    createdAt?: Date | string
  }

  export type CommunityCommentUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    author?: UserUpdateOneRequiredWithoutCommentsNestedInput
  }

  export type CommunityCommentUncheckedUpdateWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CommunityCommentUncheckedUpdateManyWithoutPostInput = {
    id?: StringFieldUpdateOperationsInput | string
    authorUserId?: StringFieldUpdateOperationsInput | string
    body?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MessageRecipientCreateManyMessageInput = {
    id?: string
    userId: string
    deliveredAt?: Date | string
    readAt?: Date | string | null
  }

  export type MessageRecipientUpdateWithoutMessageInput = {
    id?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutMessageRecipientsNestedInput
  }

  export type MessageRecipientUncheckedUpdateWithoutMessageInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type MessageRecipientUncheckedUpdateManyWithoutMessageInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    deliveredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    readAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SubscriptionCreateManyMembershipPlanInput = {
    id?: string
    userId: string
    status?: $Enums.SubscriptionStatus
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SubscriptionUpdateWithoutMembershipPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSubscriptionsNestedInput
    payments?: PaymentUpdateManyWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateWithoutMembershipPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    payments?: PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput
  }

  export type SubscriptionUncheckedUpdateManyWithoutMembershipPlanInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    status?: EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentCreateManySubscriptionInput = {
    id?: string
    userId: string
    amountKRW: number
    provider: string
    status: $Enums.PaymentStatus
    paidAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentUpdateWithoutSubscriptionInput = {
    id?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type PaymentUncheckedUpdateWithoutSubscriptionInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUncheckedUpdateManyWithoutSubscriptionInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    amountKRW?: IntFieldUpdateOperationsInput | number
    provider?: StringFieldUpdateOperationsInput | string
    status?: EnumPaymentStatusFieldUpdateOperationsInput | $Enums.PaymentStatus
    paidAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModerationActionCreateManyReportInput = {
    id?: string
    adminUserId: string
    actionType: $Enums.ModerationActionType
    note?: string | null
    createdAt?: Date | string
  }

  export type ModerationActionUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    adminUser?: UserUpdateOneRequiredWithoutModerationActionsNestedInput
  }

  export type ModerationActionUncheckedUpdateWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    adminUserId?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModerationActionUncheckedUpdateManyWithoutReportInput = {
    id?: StringFieldUpdateOperationsInput | string
    adminUserId?: StringFieldUpdateOperationsInput | string
    actionType?: EnumModerationActionTypeFieldUpdateOperationsInput | $Enums.ModerationActionType
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use FandomCountOutputTypeDefaultArgs instead
     */
    export type FandomCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FandomCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserCountOutputTypeDefaultArgs instead
     */
    export type UserCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ArtistCountOutputTypeDefaultArgs instead
     */
    export type ArtistCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ArtistCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CommunityPostCountOutputTypeDefaultArgs instead
     */
    export type CommunityPostCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CommunityPostCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ArtistMessageCountOutputTypeDefaultArgs instead
     */
    export type ArtistMessageCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ArtistMessageCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MembershipPlanCountOutputTypeDefaultArgs instead
     */
    export type MembershipPlanCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MembershipPlanCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SubscriptionCountOutputTypeDefaultArgs instead
     */
    export type SubscriptionCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SubscriptionCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ReportCountOutputTypeDefaultArgs instead
     */
    export type ReportCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ReportCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FandomDefaultArgs instead
     */
    export type FandomArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FandomDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserDefaultArgs instead
     */
    export type UserArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ArtistDefaultArgs instead
     */
    export type ArtistArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ArtistDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CommunityPostDefaultArgs instead
     */
    export type CommunityPostArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CommunityPostDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CommunityCommentDefaultArgs instead
     */
    export type CommunityCommentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CommunityCommentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ArtistMessageDefaultArgs instead
     */
    export type ArtistMessageArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ArtistMessageDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MembershipPlanDefaultArgs instead
     */
    export type MembershipPlanArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MembershipPlanDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SubscriptionDefaultArgs instead
     */
    export type SubscriptionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SubscriptionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PaymentDefaultArgs instead
     */
    export type PaymentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PaymentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ReportDefaultArgs instead
     */
    export type ReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ReportDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ModerationActionDefaultArgs instead
     */
    export type ModerationActionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ModerationActionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ArtistSelectionDefaultArgs instead
     */
    export type ArtistSelectionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ArtistSelectionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MessageRecipientDefaultArgs instead
     */
    export type MessageRecipientArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MessageRecipientDefaultArgs<ExtArgs>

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