export declare const analyst_type: {
    readonly performance_analyst: "performance_analyst";
    readonly video_analyst: "video_analyst";
    readonly data_analyst: "data_analyst";
    readonly opposition_analyst: "opposition_analyst";
};
export type analyst_type = (typeof analyst_type)[keyof typeof analyst_type];
export declare const coach_type: {
    readonly head_coach: "head_coach";
    readonly assistant_coach: "assistant_coach";
    readonly goalkeeping_coach: "goalkeeping_coach";
    readonly fitness_coach: "fitness_coach";
    readonly youth_coach: "youth_coach";
};
export type coach_type = (typeof coach_type)[keyof typeof coach_type];
export declare const notification_entity_type: {
    readonly post: "post";
    readonly comment: "comment";
    readonly message: "message";
    readonly club_affiliation: "club_affiliation";
};
export type notification_entity_type = (typeof notification_entity_type)[keyof typeof notification_entity_type];
export declare const notification_type: {
    readonly like: "like";
    readonly comment: "comment";
    readonly message: "message";
    readonly club_affiliation_added: "club_affiliation_added";
};
export type notification_type = (typeof notification_type)[keyof typeof notification_type];
export declare const playing_position: {
    readonly goalkeeper: "goalkeeper";
    readonly right_back: "right_back";
    readonly left_back: "left_back";
    readonly center_back: "center_back";
    readonly defensive_midfield: "defensive_midfield";
    readonly central_midfield: "central_midfield";
    readonly attacking_midfield: "attacking_midfield";
    readonly right_winger: "right_winger";
    readonly left_winger: "left_winger";
    readonly striker: "striker";
};
export type playing_position = (typeof playing_position)[keyof typeof playing_position];
export declare const scout_type: {
    readonly domestic_scout: "domestic_scout";
    readonly international_scout: "international_scout";
    readonly youth_scout: "youth_scout";
    readonly opposition_scout: "opposition_scout";
};
export type scout_type = (typeof scout_type)[keyof typeof scout_type];
export declare const user_role: {
    readonly player: "player";
    readonly coach: "coach";
    readonly analyst: "analyst";
    readonly scout: "scout";
    readonly therapist: "therapist";
    readonly club_admin: "club_admin";
};
export type user_role = (typeof user_role)[keyof typeof user_role];
