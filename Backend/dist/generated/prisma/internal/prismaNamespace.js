"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineExtension = exports.NullsOrder = exports.QueryMode = exports.SortOrder = exports.UsersScalarFieldEnum = exports.Therapist_profilesScalarFieldEnum = exports.Scout_profilesScalarFieldEnum = exports.Saved_postsScalarFieldEnum = exports.PostsScalarFieldEnum = exports.Post_likesScalarFieldEnum = exports.Player_profilesScalarFieldEnum = exports.NotificationsScalarFieldEnum = exports.MessagesScalarFieldEnum = exports.LeaguesScalarFieldEnum = exports.FollowsScalarFieldEnum = exports.CountriesScalarFieldEnum = exports.ConversationsScalarFieldEnum = exports.CommentsScalarFieldEnum = exports.Coach_profilesScalarFieldEnum = exports.ClubsScalarFieldEnum = exports.Club_affiliationsScalarFieldEnum = exports.Club_admin_profilesScalarFieldEnum = exports.CitiesScalarFieldEnum = exports.CertificationsScalarFieldEnum = exports.Analyst_profilesScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.9.1",
    engine: "e922089b7d7502aff4249d5da3420f6fa55fc6ad"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    analyst_profiles: 'analyst_profiles',
    certifications: 'certifications',
    cities: 'cities',
    club_admin_profiles: 'club_admin_profiles',
    club_affiliations: 'club_affiliations',
    clubs: 'clubs',
    coach_profiles: 'coach_profiles',
    comments: 'comments',
    conversations: 'conversations',
    countries: 'countries',
    follows: 'follows',
    leagues: 'leagues',
    messages: 'messages',
    notifications: 'notifications',
    player_profiles: 'player_profiles',
    post_likes: 'post_likes',
    posts: 'posts',
    saved_posts: 'saved_posts',
    scout_profiles: 'scout_profiles',
    therapist_profiles: 'therapist_profiles',
    users: 'users'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.Analyst_profilesScalarFieldEnum = {
    user_id: 'user_id',
    analyst_type: 'analyst_type',
    portfolio_link: 'portfolio_link'
};
exports.CertificationsScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    title: 'title',
    image_url: 'image_url',
    issued_by: 'issued_by',
    issued_date: 'issued_date',
    created_at: 'created_at'
};
exports.CitiesScalarFieldEnum = {
    id: 'id',
    country_id: 'country_id',
    name: 'name'
};
exports.Club_admin_profilesScalarFieldEnum = {
    user_id: 'user_id',
    club_id: 'club_id',
    position_title: 'position_title'
};
exports.Club_affiliationsScalarFieldEnum = {
    id: 'id',
    user_id: 'user_id',
    club_id: 'club_id',
    role_title: 'role_title',
    start_date: 'start_date',
    end_date: 'end_date'
};
exports.ClubsScalarFieldEnum = {
    id: 'id',
    name: 'name',
    league_id: 'league_id',
    country_id: 'country_id',
    contact_info: 'contact_info',
    created_at: 'created_at'
};
exports.Coach_profilesScalarFieldEnum = {
    user_id: 'user_id',
    coach_type: 'coach_type',
    portfolio_link: 'portfolio_link'
};
exports.CommentsScalarFieldEnum = {
    id: 'id',
    post_id: 'post_id',
    author_id: 'author_id',
    content: 'content',
    created_at: 'created_at'
};
exports.ConversationsScalarFieldEnum = {
    id: 'id',
    user_a_id: 'user_a_id',
    user_b_id: 'user_b_id',
    last_message_at: 'last_message_at',
    created_at: 'created_at'
};
exports.CountriesScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name'
};
exports.FollowsScalarFieldEnum = {
    follower_id: 'follower_id',
    following_id: 'following_id',
    created_at: 'created_at'
};
exports.LeaguesScalarFieldEnum = {
    id: 'id',
    name: 'name',
    country_id: 'country_id',
    level: 'level'
};
exports.MessagesScalarFieldEnum = {
    id: 'id',
    conversation_id: 'conversation_id',
    sender_id: 'sender_id',
    content: 'content',
    created_at: 'created_at',
    read_at: 'read_at'
};
exports.NotificationsScalarFieldEnum = {
    id: 'id',
    recipient_id: 'recipient_id',
    actor_id: 'actor_id',
    type: 'type',
    entity_type: 'entity_type',
    entity_id: 'entity_id',
    is_read: 'is_read',
    created_at: 'created_at'
};
exports.Player_profilesScalarFieldEnum = {
    user_id: 'user_id',
    date_of_birth: 'date_of_birth',
    height_cm: 'height_cm',
    weight_kg: 'weight_kg',
    primary_position: 'primary_position',
    secondary_position: 'secondary_position',
    preferred_foot: 'preferred_foot',
    league_level: 'league_level',
    portfolio_link: 'portfolio_link'
};
exports.Post_likesScalarFieldEnum = {
    user_id: 'user_id',
    post_id: 'post_id',
    created_at: 'created_at'
};
exports.PostsScalarFieldEnum = {
    id: 'id',
    author_id: 'author_id',
    content_text: 'content_text',
    image_url: 'image_url',
    created_at: 'created_at'
};
exports.Saved_postsScalarFieldEnum = {
    user_id: 'user_id',
    post_id: 'post_id',
    created_at: 'created_at'
};
exports.Scout_profilesScalarFieldEnum = {
    user_id: 'user_id',
    scout_type: 'scout_type',
    players_recommended: 'players_recommended',
    portfolio_link: 'portfolio_link'
};
exports.Therapist_profilesScalarFieldEnum = {
    user_id: 'user_id',
    specialization: 'specialization',
    portfolio_link: 'portfolio_link'
};
exports.UsersScalarFieldEnum = {
    id: 'id',
    email: 'email',
    password_hash: 'password_hash',
    role: 'role',
    full_name: 'full_name',
    avatar_url: 'avatar_url',
    bio: 'bio',
    city_id: 'city_id',
    created_at: 'created_at',
    updated_at: 'updated_at'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map