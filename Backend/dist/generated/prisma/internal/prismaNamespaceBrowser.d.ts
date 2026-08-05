import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly analyst_profiles: "analyst_profiles";
    readonly certifications: "certifications";
    readonly cities: "cities";
    readonly club_admin_profiles: "club_admin_profiles";
    readonly club_affiliations: "club_affiliations";
    readonly clubs: "clubs";
    readonly coach_profiles: "coach_profiles";
    readonly comments: "comments";
    readonly conversations: "conversations";
    readonly countries: "countries";
    readonly follows: "follows";
    readonly leagues: "leagues";
    readonly messages: "messages";
    readonly notifications: "notifications";
    readonly player_profiles: "player_profiles";
    readonly post_likes: "post_likes";
    readonly posts: "posts";
    readonly saved_posts: "saved_posts";
    readonly scout_profiles: "scout_profiles";
    readonly therapist_profiles: "therapist_profiles";
    readonly users: "users";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const Analyst_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly analyst_type: "analyst_type";
    readonly portfolio_link: "portfolio_link";
};
export type Analyst_profilesScalarFieldEnum = (typeof Analyst_profilesScalarFieldEnum)[keyof typeof Analyst_profilesScalarFieldEnum];
export declare const CertificationsScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly title: "title";
    readonly image_url: "image_url";
    readonly issued_by: "issued_by";
    readonly issued_date: "issued_date";
    readonly created_at: "created_at";
};
export type CertificationsScalarFieldEnum = (typeof CertificationsScalarFieldEnum)[keyof typeof CertificationsScalarFieldEnum];
export declare const CitiesScalarFieldEnum: {
    readonly id: "id";
    readonly country_id: "country_id";
    readonly name: "name";
};
export type CitiesScalarFieldEnum = (typeof CitiesScalarFieldEnum)[keyof typeof CitiesScalarFieldEnum];
export declare const Club_admin_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly club_id: "club_id";
    readonly position_title: "position_title";
};
export type Club_admin_profilesScalarFieldEnum = (typeof Club_admin_profilesScalarFieldEnum)[keyof typeof Club_admin_profilesScalarFieldEnum];
export declare const Club_affiliationsScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly club_id: "club_id";
    readonly role_title: "role_title";
    readonly start_date: "start_date";
    readonly end_date: "end_date";
};
export type Club_affiliationsScalarFieldEnum = (typeof Club_affiliationsScalarFieldEnum)[keyof typeof Club_affiliationsScalarFieldEnum];
export declare const ClubsScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly league_id: "league_id";
    readonly country_id: "country_id";
    readonly contact_info: "contact_info";
    readonly created_at: "created_at";
};
export type ClubsScalarFieldEnum = (typeof ClubsScalarFieldEnum)[keyof typeof ClubsScalarFieldEnum];
export declare const Coach_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly coach_type: "coach_type";
    readonly portfolio_link: "portfolio_link";
};
export type Coach_profilesScalarFieldEnum = (typeof Coach_profilesScalarFieldEnum)[keyof typeof Coach_profilesScalarFieldEnum];
export declare const CommentsScalarFieldEnum: {
    readonly id: "id";
    readonly post_id: "post_id";
    readonly author_id: "author_id";
    readonly content: "content";
    readonly created_at: "created_at";
};
export type CommentsScalarFieldEnum = (typeof CommentsScalarFieldEnum)[keyof typeof CommentsScalarFieldEnum];
export declare const ConversationsScalarFieldEnum: {
    readonly id: "id";
    readonly user_a_id: "user_a_id";
    readonly user_b_id: "user_b_id";
    readonly last_message_at: "last_message_at";
    readonly created_at: "created_at";
};
export type ConversationsScalarFieldEnum = (typeof ConversationsScalarFieldEnum)[keyof typeof ConversationsScalarFieldEnum];
export declare const CountriesScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
};
export type CountriesScalarFieldEnum = (typeof CountriesScalarFieldEnum)[keyof typeof CountriesScalarFieldEnum];
export declare const FollowsScalarFieldEnum: {
    readonly follower_id: "follower_id";
    readonly following_id: "following_id";
    readonly created_at: "created_at";
};
export type FollowsScalarFieldEnum = (typeof FollowsScalarFieldEnum)[keyof typeof FollowsScalarFieldEnum];
export declare const LeaguesScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly country_id: "country_id";
    readonly level: "level";
};
export type LeaguesScalarFieldEnum = (typeof LeaguesScalarFieldEnum)[keyof typeof LeaguesScalarFieldEnum];
export declare const MessagesScalarFieldEnum: {
    readonly id: "id";
    readonly conversation_id: "conversation_id";
    readonly sender_id: "sender_id";
    readonly content: "content";
    readonly created_at: "created_at";
    readonly read_at: "read_at";
};
export type MessagesScalarFieldEnum = (typeof MessagesScalarFieldEnum)[keyof typeof MessagesScalarFieldEnum];
export declare const NotificationsScalarFieldEnum: {
    readonly id: "id";
    readonly recipient_id: "recipient_id";
    readonly actor_id: "actor_id";
    readonly type: "type";
    readonly entity_type: "entity_type";
    readonly entity_id: "entity_id";
    readonly is_read: "is_read";
    readonly created_at: "created_at";
};
export type NotificationsScalarFieldEnum = (typeof NotificationsScalarFieldEnum)[keyof typeof NotificationsScalarFieldEnum];
export declare const Player_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly date_of_birth: "date_of_birth";
    readonly height_cm: "height_cm";
    readonly weight_kg: "weight_kg";
    readonly primary_position: "primary_position";
    readonly secondary_position: "secondary_position";
    readonly preferred_foot: "preferred_foot";
    readonly league_level: "league_level";
    readonly portfolio_link: "portfolio_link";
};
export type Player_profilesScalarFieldEnum = (typeof Player_profilesScalarFieldEnum)[keyof typeof Player_profilesScalarFieldEnum];
export declare const Post_likesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly post_id: "post_id";
    readonly created_at: "created_at";
};
export type Post_likesScalarFieldEnum = (typeof Post_likesScalarFieldEnum)[keyof typeof Post_likesScalarFieldEnum];
export declare const PostsScalarFieldEnum: {
    readonly id: "id";
    readonly author_id: "author_id";
    readonly content_text: "content_text";
    readonly image_url: "image_url";
    readonly created_at: "created_at";
};
export type PostsScalarFieldEnum = (typeof PostsScalarFieldEnum)[keyof typeof PostsScalarFieldEnum];
export declare const Saved_postsScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly post_id: "post_id";
    readonly created_at: "created_at";
};
export type Saved_postsScalarFieldEnum = (typeof Saved_postsScalarFieldEnum)[keyof typeof Saved_postsScalarFieldEnum];
export declare const Scout_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly scout_type: "scout_type";
    readonly players_recommended: "players_recommended";
    readonly portfolio_link: "portfolio_link";
};
export type Scout_profilesScalarFieldEnum = (typeof Scout_profilesScalarFieldEnum)[keyof typeof Scout_profilesScalarFieldEnum];
export declare const Therapist_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly specialization: "specialization";
    readonly portfolio_link: "portfolio_link";
};
export type Therapist_profilesScalarFieldEnum = (typeof Therapist_profilesScalarFieldEnum)[keyof typeof Therapist_profilesScalarFieldEnum];
export declare const UsersScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly password_hash: "password_hash";
    readonly role: "role";
    readonly full_name: "full_name";
    readonly avatar_url: "avatar_url";
    readonly bio: "bio";
    readonly city_id: "city_id";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
