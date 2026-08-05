import * as $Enums from "./enums.js";
import type * as Prisma from "./internal/prismaNamespace.js";
export type UuidFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedUuidFilter<$PrismaModel> | string;
};
export type Enumanalyst_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.analyst_type | Prisma.Enumanalyst_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.analyst_type[] | Prisma.ListEnumanalyst_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.analyst_type[] | Prisma.ListEnumanalyst_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumanalyst_typeFilter<$PrismaModel> | $Enums.analyst_type;
};
export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type SortOrderInput = {
    sort: Prisma.SortOrder;
    nulls?: Prisma.NullsOrder;
};
export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedUuidWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type Enumanalyst_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.analyst_type | Prisma.Enumanalyst_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.analyst_type[] | Prisma.ListEnumanalyst_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.analyst_type[] | Prisma.ListEnumanalyst_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumanalyst_typeWithAggregatesFilter<$PrismaModel> | $Enums.analyst_type;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumanalyst_typeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumanalyst_typeFilter<$PrismaModel>;
};
export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type StringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type IntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedUuidNullableFilter<$PrismaModel> | string | null;
};
export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type Enumcoach_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.coach_type | Prisma.Enumcoach_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.coach_type[] | Prisma.ListEnumcoach_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.coach_type[] | Prisma.ListEnumcoach_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumcoach_typeFilter<$PrismaModel> | $Enums.coach_type;
};
export type Enumcoach_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.coach_type | Prisma.Enumcoach_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.coach_type[] | Prisma.ListEnumcoach_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.coach_type[] | Prisma.ListEnumcoach_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumcoach_typeWithAggregatesFilter<$PrismaModel> | $Enums.coach_type;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumcoach_typeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumcoach_typeFilter<$PrismaModel>;
};
export type Enumnotification_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.notification_type | Prisma.Enumnotification_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.notification_type[] | Prisma.ListEnumnotification_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.notification_type[] | Prisma.ListEnumnotification_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumnotification_typeFilter<$PrismaModel> | $Enums.notification_type;
};
export type Enumnotification_entity_typeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.notification_entity_type | Prisma.Enumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.notification_entity_type[] | Prisma.ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.notification_entity_type[] | Prisma.ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumnotification_entity_typeNullableFilter<$PrismaModel> | $Enums.notification_entity_type | null;
};
export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type Enumnotification_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.notification_type | Prisma.Enumnotification_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.notification_type[] | Prisma.ListEnumnotification_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.notification_type[] | Prisma.ListEnumnotification_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumnotification_typeWithAggregatesFilter<$PrismaModel> | $Enums.notification_type;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumnotification_typeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumnotification_typeFilter<$PrismaModel>;
};
export type Enumnotification_entity_typeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.notification_entity_type | Prisma.Enumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.notification_entity_type[] | Prisma.ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.notification_entity_type[] | Prisma.ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumnotification_entity_typeNullableWithAggregatesFilter<$PrismaModel> | $Enums.notification_entity_type | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumnotification_entity_typeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumnotification_entity_typeNullableFilter<$PrismaModel>;
};
export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type Enumplaying_positionFilter<$PrismaModel = never> = {
    equals?: $Enums.playing_position | Prisma.Enumplaying_positionFieldRefInput<$PrismaModel>;
    in?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel>;
    notIn?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumplaying_positionFilter<$PrismaModel> | $Enums.playing_position;
};
export type Enumplaying_positionNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.playing_position | Prisma.Enumplaying_positionFieldRefInput<$PrismaModel> | null;
    in?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumplaying_positionNullableFilter<$PrismaModel> | $Enums.playing_position | null;
};
export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type Enumplaying_positionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.playing_position | Prisma.Enumplaying_positionFieldRefInput<$PrismaModel>;
    in?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel>;
    notIn?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumplaying_positionWithAggregatesFilter<$PrismaModel> | $Enums.playing_position;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumplaying_positionFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumplaying_positionFilter<$PrismaModel>;
};
export type Enumplaying_positionNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.playing_position | Prisma.Enumplaying_positionFieldRefInput<$PrismaModel> | null;
    in?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumplaying_positionNullableWithAggregatesFilter<$PrismaModel> | $Enums.playing_position | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumplaying_positionNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumplaying_positionNullableFilter<$PrismaModel>;
};
export type Enumscout_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.scout_type | Prisma.Enumscout_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.scout_type[] | Prisma.ListEnumscout_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.scout_type[] | Prisma.ListEnumscout_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumscout_typeFilter<$PrismaModel> | $Enums.scout_type;
};
export type Enumscout_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.scout_type | Prisma.Enumscout_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.scout_type[] | Prisma.ListEnumscout_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.scout_type[] | Prisma.ListEnumscout_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumscout_typeWithAggregatesFilter<$PrismaModel> | $Enums.scout_type;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumscout_typeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumscout_typeFilter<$PrismaModel>;
};
export type Enumuser_roleFilter<$PrismaModel = never> = {
    equals?: $Enums.user_role | Prisma.Enumuser_roleFieldRefInput<$PrismaModel>;
    in?: $Enums.user_role[] | Prisma.ListEnumuser_roleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.user_role[] | Prisma.ListEnumuser_roleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumuser_roleFilter<$PrismaModel> | $Enums.user_role;
};
export type Enumuser_roleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.user_role | Prisma.Enumuser_roleFieldRefInput<$PrismaModel>;
    in?: $Enums.user_role[] | Prisma.ListEnumuser_roleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.user_role[] | Prisma.ListEnumuser_roleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumuser_roleWithAggregatesFilter<$PrismaModel> | $Enums.user_role;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumuser_roleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumuser_roleFilter<$PrismaModel>;
};
export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedUuidFilter<$PrismaModel> | string;
};
export type NestedEnumanalyst_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.analyst_type | Prisma.Enumanalyst_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.analyst_type[] | Prisma.ListEnumanalyst_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.analyst_type[] | Prisma.ListEnumanalyst_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumanalyst_typeFilter<$PrismaModel> | $Enums.analyst_type;
};
export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedUuidWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type NestedEnumanalyst_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.analyst_type | Prisma.Enumanalyst_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.analyst_type[] | Prisma.ListEnumanalyst_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.analyst_type[] | Prisma.ListEnumanalyst_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumanalyst_typeWithAggregatesFilter<$PrismaModel> | $Enums.analyst_type;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumanalyst_typeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumanalyst_typeFilter<$PrismaModel>;
};
export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatFilter<$PrismaModel> | number;
};
export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedUuidNullableFilter<$PrismaModel> | string | null;
};
export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type NestedEnumcoach_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.coach_type | Prisma.Enumcoach_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.coach_type[] | Prisma.ListEnumcoach_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.coach_type[] | Prisma.ListEnumcoach_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumcoach_typeFilter<$PrismaModel> | $Enums.coach_type;
};
export type NestedEnumcoach_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.coach_type | Prisma.Enumcoach_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.coach_type[] | Prisma.ListEnumcoach_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.coach_type[] | Prisma.ListEnumcoach_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumcoach_typeWithAggregatesFilter<$PrismaModel> | $Enums.coach_type;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumcoach_typeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumcoach_typeFilter<$PrismaModel>;
};
export type NestedEnumnotification_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.notification_type | Prisma.Enumnotification_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.notification_type[] | Prisma.ListEnumnotification_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.notification_type[] | Prisma.ListEnumnotification_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumnotification_typeFilter<$PrismaModel> | $Enums.notification_type;
};
export type NestedEnumnotification_entity_typeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.notification_entity_type | Prisma.Enumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.notification_entity_type[] | Prisma.ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.notification_entity_type[] | Prisma.ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumnotification_entity_typeNullableFilter<$PrismaModel> | $Enums.notification_entity_type | null;
};
export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type NestedEnumnotification_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.notification_type | Prisma.Enumnotification_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.notification_type[] | Prisma.ListEnumnotification_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.notification_type[] | Prisma.ListEnumnotification_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumnotification_typeWithAggregatesFilter<$PrismaModel> | $Enums.notification_type;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumnotification_typeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumnotification_typeFilter<$PrismaModel>;
};
export type NestedEnumnotification_entity_typeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.notification_entity_type | Prisma.Enumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.notification_entity_type[] | Prisma.ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.notification_entity_type[] | Prisma.ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumnotification_entity_typeNullableWithAggregatesFilter<$PrismaModel> | $Enums.notification_entity_type | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumnotification_entity_typeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumnotification_entity_typeNullableFilter<$PrismaModel>;
};
export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type NestedEnumplaying_positionFilter<$PrismaModel = never> = {
    equals?: $Enums.playing_position | Prisma.Enumplaying_positionFieldRefInput<$PrismaModel>;
    in?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel>;
    notIn?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumplaying_positionFilter<$PrismaModel> | $Enums.playing_position;
};
export type NestedEnumplaying_positionNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.playing_position | Prisma.Enumplaying_positionFieldRefInput<$PrismaModel> | null;
    in?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumplaying_positionNullableFilter<$PrismaModel> | $Enums.playing_position | null;
};
export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatNullableFilter<$PrismaModel> | number | null;
};
export type NestedEnumplaying_positionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.playing_position | Prisma.Enumplaying_positionFieldRefInput<$PrismaModel>;
    in?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel>;
    notIn?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumplaying_positionWithAggregatesFilter<$PrismaModel> | $Enums.playing_position;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumplaying_positionFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumplaying_positionFilter<$PrismaModel>;
};
export type NestedEnumplaying_positionNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.playing_position | Prisma.Enumplaying_positionFieldRefInput<$PrismaModel> | null;
    in?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.playing_position[] | Prisma.ListEnumplaying_positionFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumplaying_positionNullableWithAggregatesFilter<$PrismaModel> | $Enums.playing_position | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumplaying_positionNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumplaying_positionNullableFilter<$PrismaModel>;
};
export type NestedEnumscout_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.scout_type | Prisma.Enumscout_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.scout_type[] | Prisma.ListEnumscout_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.scout_type[] | Prisma.ListEnumscout_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumscout_typeFilter<$PrismaModel> | $Enums.scout_type;
};
export type NestedEnumscout_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.scout_type | Prisma.Enumscout_typeFieldRefInput<$PrismaModel>;
    in?: $Enums.scout_type[] | Prisma.ListEnumscout_typeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.scout_type[] | Prisma.ListEnumscout_typeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumscout_typeWithAggregatesFilter<$PrismaModel> | $Enums.scout_type;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumscout_typeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumscout_typeFilter<$PrismaModel>;
};
export type NestedEnumuser_roleFilter<$PrismaModel = never> = {
    equals?: $Enums.user_role | Prisma.Enumuser_roleFieldRefInput<$PrismaModel>;
    in?: $Enums.user_role[] | Prisma.ListEnumuser_roleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.user_role[] | Prisma.ListEnumuser_roleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumuser_roleFilter<$PrismaModel> | $Enums.user_role;
};
export type NestedEnumuser_roleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.user_role | Prisma.Enumuser_roleFieldRefInput<$PrismaModel>;
    in?: $Enums.user_role[] | Prisma.ListEnumuser_roleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.user_role[] | Prisma.ListEnumuser_roleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumuser_roleWithAggregatesFilter<$PrismaModel> | $Enums.user_role;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumuser_roleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumuser_roleFilter<$PrismaModel>;
};
