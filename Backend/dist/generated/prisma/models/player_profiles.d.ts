import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type player_profilesModel = runtime.Types.Result.DefaultSelection<Prisma.$player_profilesPayload>;
export type AggregatePlayer_profiles = {
    _count: Player_profilesCountAggregateOutputType | null;
    _avg: Player_profilesAvgAggregateOutputType | null;
    _sum: Player_profilesSumAggregateOutputType | null;
    _min: Player_profilesMinAggregateOutputType | null;
    _max: Player_profilesMaxAggregateOutputType | null;
};
export type Player_profilesAvgAggregateOutputType = {
    height_cm: number | null;
    weight_kg: number | null;
    league_level: number | null;
};
export type Player_profilesSumAggregateOutputType = {
    height_cm: number | null;
    weight_kg: number | null;
    league_level: number | null;
};
export type Player_profilesMinAggregateOutputType = {
    user_id: string | null;
    date_of_birth: Date | null;
    height_cm: number | null;
    weight_kg: number | null;
    primary_position: $Enums.playing_position | null;
    secondary_position: $Enums.playing_position | null;
    preferred_foot: string | null;
    league_level: number | null;
    portfolio_link: string | null;
};
export type Player_profilesMaxAggregateOutputType = {
    user_id: string | null;
    date_of_birth: Date | null;
    height_cm: number | null;
    weight_kg: number | null;
    primary_position: $Enums.playing_position | null;
    secondary_position: $Enums.playing_position | null;
    preferred_foot: string | null;
    league_level: number | null;
    portfolio_link: string | null;
};
export type Player_profilesCountAggregateOutputType = {
    user_id: number;
    date_of_birth: number;
    height_cm: number;
    weight_kg: number;
    primary_position: number;
    secondary_position: number;
    preferred_foot: number;
    league_level: number;
    portfolio_link: number;
    _all: number;
};
export type Player_profilesAvgAggregateInputType = {
    height_cm?: true;
    weight_kg?: true;
    league_level?: true;
};
export type Player_profilesSumAggregateInputType = {
    height_cm?: true;
    weight_kg?: true;
    league_level?: true;
};
export type Player_profilesMinAggregateInputType = {
    user_id?: true;
    date_of_birth?: true;
    height_cm?: true;
    weight_kg?: true;
    primary_position?: true;
    secondary_position?: true;
    preferred_foot?: true;
    league_level?: true;
    portfolio_link?: true;
};
export type Player_profilesMaxAggregateInputType = {
    user_id?: true;
    date_of_birth?: true;
    height_cm?: true;
    weight_kg?: true;
    primary_position?: true;
    secondary_position?: true;
    preferred_foot?: true;
    league_level?: true;
    portfolio_link?: true;
};
export type Player_profilesCountAggregateInputType = {
    user_id?: true;
    date_of_birth?: true;
    height_cm?: true;
    weight_kg?: true;
    primary_position?: true;
    secondary_position?: true;
    preferred_foot?: true;
    league_level?: true;
    portfolio_link?: true;
    _all?: true;
};
export type Player_profilesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.player_profilesWhereInput;
    orderBy?: Prisma.player_profilesOrderByWithRelationInput | Prisma.player_profilesOrderByWithRelationInput[];
    cursor?: Prisma.player_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Player_profilesCountAggregateInputType;
    _avg?: Player_profilesAvgAggregateInputType;
    _sum?: Player_profilesSumAggregateInputType;
    _min?: Player_profilesMinAggregateInputType;
    _max?: Player_profilesMaxAggregateInputType;
};
export type GetPlayer_profilesAggregateType<T extends Player_profilesAggregateArgs> = {
    [P in keyof T & keyof AggregatePlayer_profiles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePlayer_profiles[P]> : Prisma.GetScalarType<T[P], AggregatePlayer_profiles[P]>;
};
export type player_profilesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.player_profilesWhereInput;
    orderBy?: Prisma.player_profilesOrderByWithAggregationInput | Prisma.player_profilesOrderByWithAggregationInput[];
    by: Prisma.Player_profilesScalarFieldEnum[] | Prisma.Player_profilesScalarFieldEnum;
    having?: Prisma.player_profilesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Player_profilesCountAggregateInputType | true;
    _avg?: Player_profilesAvgAggregateInputType;
    _sum?: Player_profilesSumAggregateInputType;
    _min?: Player_profilesMinAggregateInputType;
    _max?: Player_profilesMaxAggregateInputType;
};
export type Player_profilesGroupByOutputType = {
    user_id: string;
    date_of_birth: Date | null;
    height_cm: number | null;
    weight_kg: number | null;
    primary_position: $Enums.playing_position;
    secondary_position: $Enums.playing_position | null;
    preferred_foot: string | null;
    league_level: number | null;
    portfolio_link: string | null;
    _count: Player_profilesCountAggregateOutputType | null;
    _avg: Player_profilesAvgAggregateOutputType | null;
    _sum: Player_profilesSumAggregateOutputType | null;
    _min: Player_profilesMinAggregateOutputType | null;
    _max: Player_profilesMaxAggregateOutputType | null;
};
export type GetPlayer_profilesGroupByPayload<T extends player_profilesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Player_profilesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Player_profilesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Player_profilesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Player_profilesGroupByOutputType[P]>;
}>>;
export type player_profilesWhereInput = {
    AND?: Prisma.player_profilesWhereInput | Prisma.player_profilesWhereInput[];
    OR?: Prisma.player_profilesWhereInput[];
    NOT?: Prisma.player_profilesWhereInput | Prisma.player_profilesWhereInput[];
    user_id?: Prisma.UuidFilter<"player_profiles"> | string;
    date_of_birth?: Prisma.DateTimeNullableFilter<"player_profiles"> | Date | string | null;
    height_cm?: Prisma.IntNullableFilter<"player_profiles"> | number | null;
    weight_kg?: Prisma.IntNullableFilter<"player_profiles"> | number | null;
    primary_position?: Prisma.Enumplaying_positionFilter<"player_profiles"> | $Enums.playing_position;
    secondary_position?: Prisma.Enumplaying_positionNullableFilter<"player_profiles"> | $Enums.playing_position | null;
    preferred_foot?: Prisma.StringNullableFilter<"player_profiles"> | string | null;
    league_level?: Prisma.IntNullableFilter<"player_profiles"> | number | null;
    portfolio_link?: Prisma.StringNullableFilter<"player_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type player_profilesOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    date_of_birth?: Prisma.SortOrderInput | Prisma.SortOrder;
    height_cm?: Prisma.SortOrderInput | Prisma.SortOrder;
    weight_kg?: Prisma.SortOrderInput | Prisma.SortOrder;
    primary_position?: Prisma.SortOrder;
    secondary_position?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferred_foot?: Prisma.SortOrderInput | Prisma.SortOrder;
    league_level?: Prisma.SortOrderInput | Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type player_profilesWhereUniqueInput = Prisma.AtLeast<{
    user_id?: string;
    AND?: Prisma.player_profilesWhereInput | Prisma.player_profilesWhereInput[];
    OR?: Prisma.player_profilesWhereInput[];
    NOT?: Prisma.player_profilesWhereInput | Prisma.player_profilesWhereInput[];
    date_of_birth?: Prisma.DateTimeNullableFilter<"player_profiles"> | Date | string | null;
    height_cm?: Prisma.IntNullableFilter<"player_profiles"> | number | null;
    weight_kg?: Prisma.IntNullableFilter<"player_profiles"> | number | null;
    primary_position?: Prisma.Enumplaying_positionFilter<"player_profiles"> | $Enums.playing_position;
    secondary_position?: Prisma.Enumplaying_positionNullableFilter<"player_profiles"> | $Enums.playing_position | null;
    preferred_foot?: Prisma.StringNullableFilter<"player_profiles"> | string | null;
    league_level?: Prisma.IntNullableFilter<"player_profiles"> | number | null;
    portfolio_link?: Prisma.StringNullableFilter<"player_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "user_id">;
export type player_profilesOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    date_of_birth?: Prisma.SortOrderInput | Prisma.SortOrder;
    height_cm?: Prisma.SortOrderInput | Prisma.SortOrder;
    weight_kg?: Prisma.SortOrderInput | Prisma.SortOrder;
    primary_position?: Prisma.SortOrder;
    secondary_position?: Prisma.SortOrderInput | Prisma.SortOrder;
    preferred_foot?: Prisma.SortOrderInput | Prisma.SortOrder;
    league_level?: Prisma.SortOrderInput | Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.player_profilesCountOrderByAggregateInput;
    _avg?: Prisma.player_profilesAvgOrderByAggregateInput;
    _max?: Prisma.player_profilesMaxOrderByAggregateInput;
    _min?: Prisma.player_profilesMinOrderByAggregateInput;
    _sum?: Prisma.player_profilesSumOrderByAggregateInput;
};
export type player_profilesScalarWhereWithAggregatesInput = {
    AND?: Prisma.player_profilesScalarWhereWithAggregatesInput | Prisma.player_profilesScalarWhereWithAggregatesInput[];
    OR?: Prisma.player_profilesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.player_profilesScalarWhereWithAggregatesInput | Prisma.player_profilesScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"player_profiles"> | string;
    date_of_birth?: Prisma.DateTimeNullableWithAggregatesFilter<"player_profiles"> | Date | string | null;
    height_cm?: Prisma.IntNullableWithAggregatesFilter<"player_profiles"> | number | null;
    weight_kg?: Prisma.IntNullableWithAggregatesFilter<"player_profiles"> | number | null;
    primary_position?: Prisma.Enumplaying_positionWithAggregatesFilter<"player_profiles"> | $Enums.playing_position;
    secondary_position?: Prisma.Enumplaying_positionNullableWithAggregatesFilter<"player_profiles"> | $Enums.playing_position | null;
    preferred_foot?: Prisma.StringNullableWithAggregatesFilter<"player_profiles"> | string | null;
    league_level?: Prisma.IntNullableWithAggregatesFilter<"player_profiles"> | number | null;
    portfolio_link?: Prisma.StringNullableWithAggregatesFilter<"player_profiles"> | string | null;
};
export type player_profilesCreateInput = {
    date_of_birth?: Date | string | null;
    height_cm?: number | null;
    weight_kg?: number | null;
    primary_position: $Enums.playing_position;
    secondary_position?: $Enums.playing_position | null;
    preferred_foot?: string | null;
    league_level?: number | null;
    portfolio_link?: string | null;
    users: Prisma.usersCreateNestedOneWithoutPlayer_profilesInput;
};
export type player_profilesUncheckedCreateInput = {
    user_id: string;
    date_of_birth?: Date | string | null;
    height_cm?: number | null;
    weight_kg?: number | null;
    primary_position: $Enums.playing_position;
    secondary_position?: $Enums.playing_position | null;
    preferred_foot?: string | null;
    league_level?: number | null;
    portfolio_link?: string | null;
};
export type player_profilesUpdateInput = {
    date_of_birth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    height_cm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weight_kg?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    primary_position?: Prisma.Enumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position;
    secondary_position?: Prisma.NullableEnumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position | null;
    preferred_foot?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutPlayer_profilesNestedInput;
};
export type player_profilesUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    date_of_birth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    height_cm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weight_kg?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    primary_position?: Prisma.Enumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position;
    secondary_position?: Prisma.NullableEnumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position | null;
    preferred_foot?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type player_profilesCreateManyInput = {
    user_id: string;
    date_of_birth?: Date | string | null;
    height_cm?: number | null;
    weight_kg?: number | null;
    primary_position: $Enums.playing_position;
    secondary_position?: $Enums.playing_position | null;
    preferred_foot?: string | null;
    league_level?: number | null;
    portfolio_link?: string | null;
};
export type player_profilesUpdateManyMutationInput = {
    date_of_birth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    height_cm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weight_kg?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    primary_position?: Prisma.Enumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position;
    secondary_position?: Prisma.NullableEnumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position | null;
    preferred_foot?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type player_profilesUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    date_of_birth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    height_cm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weight_kg?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    primary_position?: Prisma.Enumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position;
    secondary_position?: Prisma.NullableEnumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position | null;
    preferred_foot?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type player_profilesCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    date_of_birth?: Prisma.SortOrder;
    height_cm?: Prisma.SortOrder;
    weight_kg?: Prisma.SortOrder;
    primary_position?: Prisma.SortOrder;
    secondary_position?: Prisma.SortOrder;
    preferred_foot?: Prisma.SortOrder;
    league_level?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type player_profilesAvgOrderByAggregateInput = {
    height_cm?: Prisma.SortOrder;
    weight_kg?: Prisma.SortOrder;
    league_level?: Prisma.SortOrder;
};
export type player_profilesMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    date_of_birth?: Prisma.SortOrder;
    height_cm?: Prisma.SortOrder;
    weight_kg?: Prisma.SortOrder;
    primary_position?: Prisma.SortOrder;
    secondary_position?: Prisma.SortOrder;
    preferred_foot?: Prisma.SortOrder;
    league_level?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type player_profilesMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    date_of_birth?: Prisma.SortOrder;
    height_cm?: Prisma.SortOrder;
    weight_kg?: Prisma.SortOrder;
    primary_position?: Prisma.SortOrder;
    secondary_position?: Prisma.SortOrder;
    preferred_foot?: Prisma.SortOrder;
    league_level?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type player_profilesSumOrderByAggregateInput = {
    height_cm?: Prisma.SortOrder;
    weight_kg?: Prisma.SortOrder;
    league_level?: Prisma.SortOrder;
};
export type Player_profilesNullableScalarRelationFilter = {
    is?: Prisma.player_profilesWhereInput | null;
    isNot?: Prisma.player_profilesWhereInput | null;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type Enumplaying_positionFieldUpdateOperationsInput = {
    set?: $Enums.playing_position;
};
export type NullableEnumplaying_positionFieldUpdateOperationsInput = {
    set?: $Enums.playing_position | null;
};
export type player_profilesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.player_profilesCreateWithoutUsersInput, Prisma.player_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.player_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.player_profilesWhereUniqueInput;
};
export type player_profilesUncheckedCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.player_profilesCreateWithoutUsersInput, Prisma.player_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.player_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.player_profilesWhereUniqueInput;
};
export type player_profilesUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.player_profilesCreateWithoutUsersInput, Prisma.player_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.player_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.player_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.player_profilesWhereInput | boolean;
    delete?: Prisma.player_profilesWhereInput | boolean;
    connect?: Prisma.player_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.player_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.player_profilesUpdateWithoutUsersInput>, Prisma.player_profilesUncheckedUpdateWithoutUsersInput>;
};
export type player_profilesUncheckedUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.player_profilesCreateWithoutUsersInput, Prisma.player_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.player_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.player_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.player_profilesWhereInput | boolean;
    delete?: Prisma.player_profilesWhereInput | boolean;
    connect?: Prisma.player_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.player_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.player_profilesUpdateWithoutUsersInput>, Prisma.player_profilesUncheckedUpdateWithoutUsersInput>;
};
export type player_profilesCreateWithoutUsersInput = {
    date_of_birth?: Date | string | null;
    height_cm?: number | null;
    weight_kg?: number | null;
    primary_position: $Enums.playing_position;
    secondary_position?: $Enums.playing_position | null;
    preferred_foot?: string | null;
    league_level?: number | null;
    portfolio_link?: string | null;
};
export type player_profilesUncheckedCreateWithoutUsersInput = {
    date_of_birth?: Date | string | null;
    height_cm?: number | null;
    weight_kg?: number | null;
    primary_position: $Enums.playing_position;
    secondary_position?: $Enums.playing_position | null;
    preferred_foot?: string | null;
    league_level?: number | null;
    portfolio_link?: string | null;
};
export type player_profilesCreateOrConnectWithoutUsersInput = {
    where: Prisma.player_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.player_profilesCreateWithoutUsersInput, Prisma.player_profilesUncheckedCreateWithoutUsersInput>;
};
export type player_profilesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.player_profilesUpdateWithoutUsersInput, Prisma.player_profilesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.player_profilesCreateWithoutUsersInput, Prisma.player_profilesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.player_profilesWhereInput;
};
export type player_profilesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.player_profilesWhereInput;
    data: Prisma.XOR<Prisma.player_profilesUpdateWithoutUsersInput, Prisma.player_profilesUncheckedUpdateWithoutUsersInput>;
};
export type player_profilesUpdateWithoutUsersInput = {
    date_of_birth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    height_cm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weight_kg?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    primary_position?: Prisma.Enumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position;
    secondary_position?: Prisma.NullableEnumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position | null;
    preferred_foot?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type player_profilesUncheckedUpdateWithoutUsersInput = {
    date_of_birth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    height_cm?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    weight_kg?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    primary_position?: Prisma.Enumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position;
    secondary_position?: Prisma.NullableEnumplaying_positionFieldUpdateOperationsInput | $Enums.playing_position | null;
    preferred_foot?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    league_level?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type player_profilesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    date_of_birth?: boolean;
    height_cm?: boolean;
    weight_kg?: boolean;
    primary_position?: boolean;
    secondary_position?: boolean;
    preferred_foot?: boolean;
    league_level?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["player_profiles"]>;
export type player_profilesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    date_of_birth?: boolean;
    height_cm?: boolean;
    weight_kg?: boolean;
    primary_position?: boolean;
    secondary_position?: boolean;
    preferred_foot?: boolean;
    league_level?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["player_profiles"]>;
export type player_profilesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    date_of_birth?: boolean;
    height_cm?: boolean;
    weight_kg?: boolean;
    primary_position?: boolean;
    secondary_position?: boolean;
    preferred_foot?: boolean;
    league_level?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["player_profiles"]>;
export type player_profilesSelectScalar = {
    user_id?: boolean;
    date_of_birth?: boolean;
    height_cm?: boolean;
    weight_kg?: boolean;
    primary_position?: boolean;
    secondary_position?: boolean;
    preferred_foot?: boolean;
    league_level?: boolean;
    portfolio_link?: boolean;
};
export type player_profilesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "date_of_birth" | "height_cm" | "weight_kg" | "primary_position" | "secondary_position" | "preferred_foot" | "league_level" | "portfolio_link", ExtArgs["result"]["player_profiles"]>;
export type player_profilesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type player_profilesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type player_profilesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $player_profilesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "player_profiles";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        date_of_birth: Date | null;
        height_cm: number | null;
        weight_kg: number | null;
        primary_position: $Enums.playing_position;
        secondary_position: $Enums.playing_position | null;
        preferred_foot: string | null;
        league_level: number | null;
        portfolio_link: string | null;
    }, ExtArgs["result"]["player_profiles"]>;
    composites: {};
};
export type player_profilesGetPayload<S extends boolean | null | undefined | player_profilesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$player_profilesPayload, S>;
export type player_profilesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<player_profilesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Player_profilesCountAggregateInputType | true;
};
export interface player_profilesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['player_profiles'];
        meta: {
            name: 'player_profiles';
        };
    };
    findUnique<T extends player_profilesFindUniqueArgs>(args: Prisma.SelectSubset<T, player_profilesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__player_profilesClient<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends player_profilesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, player_profilesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__player_profilesClient<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends player_profilesFindFirstArgs>(args?: Prisma.SelectSubset<T, player_profilesFindFirstArgs<ExtArgs>>): Prisma.Prisma__player_profilesClient<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends player_profilesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, player_profilesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__player_profilesClient<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends player_profilesFindManyArgs>(args?: Prisma.SelectSubset<T, player_profilesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends player_profilesCreateArgs>(args: Prisma.SelectSubset<T, player_profilesCreateArgs<ExtArgs>>): Prisma.Prisma__player_profilesClient<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends player_profilesCreateManyArgs>(args?: Prisma.SelectSubset<T, player_profilesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends player_profilesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, player_profilesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends player_profilesDeleteArgs>(args: Prisma.SelectSubset<T, player_profilesDeleteArgs<ExtArgs>>): Prisma.Prisma__player_profilesClient<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends player_profilesUpdateArgs>(args: Prisma.SelectSubset<T, player_profilesUpdateArgs<ExtArgs>>): Prisma.Prisma__player_profilesClient<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends player_profilesDeleteManyArgs>(args?: Prisma.SelectSubset<T, player_profilesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends player_profilesUpdateManyArgs>(args: Prisma.SelectSubset<T, player_profilesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends player_profilesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, player_profilesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends player_profilesUpsertArgs>(args: Prisma.SelectSubset<T, player_profilesUpsertArgs<ExtArgs>>): Prisma.Prisma__player_profilesClient<runtime.Types.Result.GetResult<Prisma.$player_profilesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends player_profilesCountArgs>(args?: Prisma.Subset<T, player_profilesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Player_profilesCountAggregateOutputType> : number>;
    aggregate<T extends Player_profilesAggregateArgs>(args: Prisma.Subset<T, Player_profilesAggregateArgs>): Prisma.PrismaPromise<GetPlayer_profilesAggregateType<T>>;
    groupBy<T extends player_profilesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: player_profilesGroupByArgs['orderBy'];
    } : {
        orderBy?: player_profilesGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, player_profilesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlayer_profilesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: player_profilesFieldRefs;
}
export interface Prisma__player_profilesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface player_profilesFieldRefs {
    readonly user_id: Prisma.FieldRef<"player_profiles", 'String'>;
    readonly date_of_birth: Prisma.FieldRef<"player_profiles", 'DateTime'>;
    readonly height_cm: Prisma.FieldRef<"player_profiles", 'Int'>;
    readonly weight_kg: Prisma.FieldRef<"player_profiles", 'Int'>;
    readonly primary_position: Prisma.FieldRef<"player_profiles", 'playing_position'>;
    readonly secondary_position: Prisma.FieldRef<"player_profiles", 'playing_position'>;
    readonly preferred_foot: Prisma.FieldRef<"player_profiles", 'String'>;
    readonly league_level: Prisma.FieldRef<"player_profiles", 'Int'>;
    readonly portfolio_link: Prisma.FieldRef<"player_profiles", 'String'>;
}
export type player_profilesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    where: Prisma.player_profilesWhereUniqueInput;
};
export type player_profilesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    where: Prisma.player_profilesWhereUniqueInput;
};
export type player_profilesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    where?: Prisma.player_profilesWhereInput;
    orderBy?: Prisma.player_profilesOrderByWithRelationInput | Prisma.player_profilesOrderByWithRelationInput[];
    cursor?: Prisma.player_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Player_profilesScalarFieldEnum | Prisma.Player_profilesScalarFieldEnum[];
};
export type player_profilesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    where?: Prisma.player_profilesWhereInput;
    orderBy?: Prisma.player_profilesOrderByWithRelationInput | Prisma.player_profilesOrderByWithRelationInput[];
    cursor?: Prisma.player_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Player_profilesScalarFieldEnum | Prisma.Player_profilesScalarFieldEnum[];
};
export type player_profilesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    where?: Prisma.player_profilesWhereInput;
    orderBy?: Prisma.player_profilesOrderByWithRelationInput | Prisma.player_profilesOrderByWithRelationInput[];
    cursor?: Prisma.player_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Player_profilesScalarFieldEnum | Prisma.Player_profilesScalarFieldEnum[];
};
export type player_profilesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.player_profilesCreateInput, Prisma.player_profilesUncheckedCreateInput>;
};
export type player_profilesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.player_profilesCreateManyInput | Prisma.player_profilesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type player_profilesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    data: Prisma.player_profilesCreateManyInput | Prisma.player_profilesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.player_profilesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type player_profilesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.player_profilesUpdateInput, Prisma.player_profilesUncheckedUpdateInput>;
    where: Prisma.player_profilesWhereUniqueInput;
};
export type player_profilesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.player_profilesUpdateManyMutationInput, Prisma.player_profilesUncheckedUpdateManyInput>;
    where?: Prisma.player_profilesWhereInput;
    limit?: number;
};
export type player_profilesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.player_profilesUpdateManyMutationInput, Prisma.player_profilesUncheckedUpdateManyInput>;
    where?: Prisma.player_profilesWhereInput;
    limit?: number;
    include?: Prisma.player_profilesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type player_profilesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    where: Prisma.player_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.player_profilesCreateInput, Prisma.player_profilesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.player_profilesUpdateInput, Prisma.player_profilesUncheckedUpdateInput>;
};
export type player_profilesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
    where: Prisma.player_profilesWhereUniqueInput;
};
export type player_profilesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.player_profilesWhereInput;
    limit?: number;
};
export type player_profilesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.player_profilesSelect<ExtArgs> | null;
    omit?: Prisma.player_profilesOmit<ExtArgs> | null;
    include?: Prisma.player_profilesInclude<ExtArgs> | null;
};
