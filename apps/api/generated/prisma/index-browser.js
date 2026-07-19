
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.FandomScalarFieldEnum = {
  id: 'id',
  name: 'name',
  locale: 'locale',
  status: 'status',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  email: 'email',
  nickname: 'nickname',
  countryCode: 'countryCode',
  role: 'role',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ArtistScalarFieldEnum = {
  id: 'id',
  fandomId: 'fandomId',
  displayName: 'displayName',
  profileImageUrl: 'profileImageUrl',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.CommunityPostScalarFieldEnum = {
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

exports.Prisma.CommunityCommentScalarFieldEnum = {
  id: 'id',
  postId: 'postId',
  authorUserId: 'authorUserId',
  body: 'body',
  createdAt: 'createdAt'
};

exports.Prisma.ArtistMessageScalarFieldEnum = {
  id: 'id',
  fandomId: 'fandomId',
  artistId: 'artistId',
  title: 'title',
  body: 'body',
  sentAt: 'sentAt'
};

exports.Prisma.MembershipPlanScalarFieldEnum = {
  id: 'id',
  fandomId: 'fandomId',
  name: 'name',
  priceKRW: 'priceKRW',
  billingCycle: 'billingCycle',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.SubscriptionScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  membershipPlanId: 'membershipPlanId',
  status: 'status',
  startedAt: 'startedAt',
  endedAt: 'endedAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.PaymentScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  subscriptionId: 'subscriptionId',
  amountKRW: 'amountKRW',
  provider: 'provider',
  status: 'status',
  paidAt: 'paidAt',
  createdAt: 'createdAt'
};

exports.Prisma.ReportScalarFieldEnum = {
  id: 'id',
  reporterUserId: 'reporterUserId',
  targetType: 'targetType',
  targetId: 'targetId',
  reason: 'reason',
  status: 'status',
  createdAt: 'createdAt'
};

exports.Prisma.ModerationActionScalarFieldEnum = {
  id: 'id',
  reportId: 'reportId',
  adminUserId: 'adminUserId',
  actionType: 'actionType',
  note: 'note',
  createdAt: 'createdAt'
};

exports.Prisma.ArtistSelectionScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  artistId: 'artistId',
  active: 'active',
  selectedAt: 'selectedAt',
  endedAt: 'endedAt'
};

exports.Prisma.MessageRecipientScalarFieldEnum = {
  id: 'id',
  messageId: 'messageId',
  userId: 'userId',
  deliveredAt: 'deliveredAt',
  readAt: 'readAt'
};

exports.Prisma.AuthAccountScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  provider: 'provider',
  providerAccountId: 'providerAccountId',
  passwordHash: 'passwordHash',
  accessTokenHash: 'accessTokenHash',
  refreshTokenHash: 'refreshTokenHash',
  createdAt: 'createdAt'
};

exports.Prisma.SessionScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  refreshToken: 'refreshToken',
  expiresAt: 'expiresAt',
  createdAt: 'createdAt'
};

exports.Prisma.UserProfileScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  profileImageUrl: 'profileImageUrl',
  bio: 'bio',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ArtistPageScalarFieldEnum = {
  id: 'id',
  artistId: 'artistId',
  title: 'title',
  description: 'description',
  status: 'status',
  createdAt: 'createdAt'
};

exports.Prisma.ArtistContentScalarFieldEnum = {
  id: 'id',
  artistId: 'artistId',
  contentType: 'contentType',
  title: 'title',
  body: 'body',
  mediaUrls: 'mediaUrls',
  publishedAt: 'publishedAt',
  createdAt: 'createdAt'
};

exports.Prisma.ArtistPostScalarFieldEnum = {
  id: 'id',
  artistId: 'artistId',
  authorType: 'authorType',
  authorUserId: 'authorUserId',
  body: 'body',
  likeCount: 'likeCount',
  commentCount: 'commentCount',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.PostCommentScalarFieldEnum = {
  id: 'id',
  postId: 'postId',
  authorUserId: 'authorUserId',
  body: 'body',
  createdAt: 'createdAt'
};

exports.Prisma.PostReactionScalarFieldEnum = {
  id: 'id',
  postId: 'postId',
  userId: 'userId',
  reactionType: 'reactionType',
  createdAt: 'createdAt'
};

exports.Prisma.EventPostScalarFieldEnum = {
  id: 'id',
  artistId: 'artistId',
  eventType: 'eventType',
  title: 'title',
  body: 'body',
  startsAt: 'startsAt',
  endsAt: 'endsAt',
  publishedAt: 'publishedAt',
  createdAt: 'createdAt'
};

exports.Prisma.EventParticipantScalarFieldEnum = {
  id: 'id',
  eventId: 'eventId',
  userId: 'userId',
  status: 'status',
  appliedAt: 'appliedAt'
};

exports.Prisma.NotificationScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  notificationType: 'notificationType',
  title: 'title',
  body: 'body',
  readAt: 'readAt',
  createdAt: 'createdAt'
};

exports.Prisma.DirectMessageScalarFieldEnum = {
  id: 'id',
  senderUserId: 'senderUserId',
  receiverUserId: 'receiverUserId',
  body: 'body',
  sentAt: 'sentAt',
  readAt: 'readAt'
};

exports.Prisma.ProductScalarFieldEnum = {
  id: 'id',
  artistId: 'artistId',
  productType: 'productType',
  name: 'name',
  price: 'price',
  status: 'status',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.OrderScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  orderStatus: 'orderStatus',
  totalAmount: 'totalAmount',
  paidAt: 'paidAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.OrderItemScalarFieldEnum = {
  id: 'id',
  orderId: 'orderId',
  productId: 'productId',
  quantity: 'quantity',
  unitPrice: 'unitPrice'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};
exports.UserRole = exports.$Enums.UserRole = {
  FAN: 'FAN',
  ARTIST: 'ARTIST',
  ADMIN: 'ADMIN'
};

exports.SubscriptionStatus = exports.$Enums.SubscriptionStatus = {
  ACTIVE: 'ACTIVE',
  PAST_DUE: 'PAST_DUE',
  CANCELED: 'CANCELED'
};

exports.PaymentStatus = exports.$Enums.PaymentStatus = {
  PAID: 'PAID',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED'
};

exports.ReportTargetType = exports.$Enums.ReportTargetType = {
  POST: 'POST',
  COMMENT: 'COMMENT',
  USER: 'USER'
};

exports.ReportStatus = exports.$Enums.ReportStatus = {
  OPEN: 'OPEN',
  CLOSED: 'CLOSED'
};

exports.ModerationActionType = exports.$Enums.ModerationActionType = {
  HIDE: 'HIDE',
  WARN: 'WARN',
  SUSPEND: 'SUSPEND'
};

exports.Prisma.ModelName = {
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
  MessageRecipient: 'MessageRecipient',
  AuthAccount: 'AuthAccount',
  Session: 'Session',
  UserProfile: 'UserProfile',
  ArtistPage: 'ArtistPage',
  ArtistContent: 'ArtistContent',
  ArtistPost: 'ArtistPost',
  PostComment: 'PostComment',
  PostReaction: 'PostReaction',
  EventPost: 'EventPost',
  EventParticipant: 'EventParticipant',
  Notification: 'Notification',
  DirectMessage: 'DirectMessage',
  Product: 'Product',
  Order: 'Order',
  OrderItem: 'OrderItem'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
