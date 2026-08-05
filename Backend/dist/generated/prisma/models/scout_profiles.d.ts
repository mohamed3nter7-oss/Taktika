import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type scout_profilesModel = runtime.Types.Result.DefaultSelection<Prisma.$scout_profilesPayload>;
export type AggregateScout_profiles = {
    _count: Scout_profilesCountAggregateOutputType | null;
    _avg: Scout_profilesAvgAggregateOutputType | null;
    _sum: Scout_profilesSumAggregateOutputType | null;
    _min: Scout_profilesMinAggregateOutputType | null;
    _max: Scout_profilesMaxAggregateOutputType | null;
};
export type Scout_profilesAvgAggregateOutputType = {
    players_recommended: number | null;
};
export type Scout_profilesSumAggregateOutputType = {
    players_recommended: number | null;
};
export type Scout_profilesMinAggregateOutputType = {
    user_id: string | null;
    scout_type: $Enums.scout_type | null;
    players_recommended: number | null;
    portfolio_link: string | null;
};
export type Scout_profilesMaxAggregateOutputType = {
    user_id: string | null;
    scout_type: $Enums.scout_type | null;
    players_recommended: number | null;
    portfolio_link: string | null;
};
export type Scout_profilesCountAggregateOutputType = {
    user_id: number;
    scout_type: number;
    players_recommended: number;
    portfolio_link: number;
    _all: number;
};
export type Scout_profilesAvgAggregateInputType = {
    players_recommended?: true;
};
export type Scout_profilesSumAggregateInputType = {
    players_recommended?: true;
};
export type Scout_profilesMinAggregateInputType = {
    user_id?: true;
    scout_type?: true;
    players_recommended?: true;
    portfolio_link?: true;
};
export type Scout_profilesMaxAggregateInputType = {
    user_id?: true;
    scout_type?: true;
    players_recommended?: true;
    portfolio_link?: true;
};
export type Scout_profilesCountAggregateInputType = {
    user_id?: true;
    scout_type?: true;
    players_recommended?: true;
    portfolio_link?: true;
    _all?: true;
};
export type Scout_profilesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.scout_profilesWhereInput;
    orderBy?: Prisma.scout_profilesOrderByWithRelationInput | Prisma.scout_profilesOrderByWithRelationInput[];
    cursor?: Prisma.scout_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Scout_profilesCountAggregateInputType;
    _avg?: Scout_profilesAvgAggregateInputType;
    _sum?: Scout_profilesSumAggregateInputType;
    _min?: Scout_profilesMinAggregateInputType;
    _max?: Scout_profilesMaxAggregateInputType;
};
export type GetScout_profilesAggregateType<T extends Scout_profilesAggregateArgs> = {
    [P in keyof T & keyof AggregateScout_profiles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateScout_profiles[P]> : Prisma.GetScalarType<T[P], AggregateScout_profiles[P]>;
};
export type scout_profilesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.scout_profilesWhereInput;
    orderBy?: Prisma.scout_profilesOrderByWithAggregationInput | Prisma.scout_profilesOrderByWithAggregationInput[];
    by: Prisma.Scout_profilesScalarFieldEnum[] | Prisma.Scout_profilesScalarFieldEnum;
    having?: Prisma.scout_profilesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Scout_profilesCountAggregateInputType | true;
    _avg?: Scout_profilesAvgAggregateInputType;
    _sum?: Scout_profilesSumAggregateInputType;
    _min?: Scout_profilesMinAggregateInputType;
    _max?: Scout_profilesMaxAggregateInputType;
};
export type Scout_profilesGroupByOutputType = {
    user_id: string;
    scout_type: $Enums.scout_type;
    players_recommended: number;
    portfolio_link: string | null;
    _count: Scout_profilesCountAggregateOutputType | null;
    _avg: Scout_profilesAvgAggregateOutputType | null;
    _sum: Scout_profilesSumAggregateOutputType | null;
    _min: Scout_profilesMinAggregateOutputType | null;
    _max: Scout_profilesMaxAggregateOutputType | null;
};
export type GetScout_profilesGroupByPayload<T extends scout_profilesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Scout_profilesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Scout_profilesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Scout_profilesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Scout_profilesGroupByOutputType[P]>;
}>>;
export type scout_profilesWhereInput = {
    AND?: Prisma.scout_profilesWhereInput | Prisma.scout_profilesWhereInput[];
    OR?: Prisma.scout_profilesWhereInput[];
    NOT?: Prisma.scout_profilesWhereInput | Prisma.scout_profilesWhereInput[];
    user_id?: Prisma.UuidFilter<"scout_profiles"> | string;
    scout_type?: Prisma.Enumscout_typeFilter<"scout_profiles"> | $Enums.scout_type;
    players_recommended?: Prisma.IntFilter<"scout_profiles"> | number;
    portfolio_link?: Prisma.StringNullableFilter<"scout_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type scout_profilesOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    scout_type?: Prisma.SortOrder;
    players_recommended?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type scout_profilesWhereUniqueInput = Prisma.AtLeast<{
    user_id?: string;
    AND?: Prisma.scout_profilesWhereInput | Prisma.scout_profilesWhereInput[];
    OR?: Prisma.scout_profilesWhereInput[];
    NOT?: Prisma.scout_profilesWhereInput | Prisma.scout_profilesWhereInput[];
    scout_type?: Prisma.Enumscout_typeFilter<"scout_profiles"> | $Enums.scout_type;
    players_recommended?: Prisma.IntFilter<"scout_profiles"> | number;
    portfolio_link?: Prisma.StringNullableFilter<"scout_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "user_id">;
export type scout_profilesOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    scout_type?: Prisma.SortOrder;
    players_recommended?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.scout_profilesCountOrderByAggregateInput;
    _avg?: Prisma.scout_profilesAvgOrderByAggregateInput;
    _max?: Prisma.scout_profilesMaxOrderByAggregateInput;
    _min?: Prisma.scout_profilesMinOrderByAggregateInput;
    _sum?: Prisma.scout_profilesSumOrderByAggregateInput;
};
export type scout_profilesScalarWhereWithAggregatesInput = {
    AND?: Prisma.scout_profilesScalarWhereWithAggregatesInput | Prisma.scout_profilesScalarWhereWithAggregatesInput[];
    OR?: Prisma.scout_profilesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.scout_profilesScalarWhereWithAggregatesInput | Prisma.scout_profilesScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"scout_profiles"> | string;
    scout_type?: Prisma.Enumscout_typeWithAggregatesFilter<"scout_profiles"> | $Enums.scout_type;
    players_recommended?: Prisma.IntWithAggregatesFilter<"scout_profiles"> | number;
    portfolio_link?: Prisma.StringNullableWithAggregatesFilter<"scout_profiles"> | string | null;
};
export type scout_profilesCreateInput = {
    scout_type: $Enums.scout_type;
    players_recommended?: number;
    portfolio_link?: string | null;
    users: Prisma.usersCreateNestedOneWithoutScout_profilesInput;
};
export type scout_profilesUncheckedCreateInput = {
    user_id: string;
    scout_type: $Enums.scout_type;
    players_recommended?: number;
    portfolio_link?: string | null;
};
export type scout_profilesUpdateInput = {
    scout_type?: Prisma.Enumscout_typeFieldUpdateOperationsInput | $Enums.scout_type;
    players_recommended?: Prisma.IntFieldUpdateOperationsInput | number;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutScout_profilesNestedInput;
};
export type scout_profilesUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    scout_type?: Prisma.Enumscout_typeFieldUpdateOperationsInput | $Enums.scout_type;
    players_recommended?: Prisma.IntFieldUpdateOperationsInput | number;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type scout_profilesCreateManyInput = {
    user_id: string;
    scout_type: $Enums.scout_type;
    players_recommended?: number;
    portfolio_link?: string | null;
};
export type scout_profilesUpdateManyMutationInput = {
    scout_type?: Prisma.Enumscout_typeFieldUpdateOperationsInput | $Enums.scout_type;
    players_recommended?: Prisma.IntFieldUpdateOperationsInput | number;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type scout_profilesUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    scout_type?: Prisma.Enumscout_typeFieldUpdateOperationsInput | $Enums.scout_type;
    players_recommended?: Prisma.IntFieldUpdateOperationsInput | number;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type scout_profilesCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    scout_type?: Prisma.SortOrder;
    players_recommended?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type scout_profilesAvgOrderByAggregateInput = {
    players_recommended?: Prisma.SortOrder;
};
export type scout_profilesMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    scout_type?: Prisma.SortOrder;
    players_recommended?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type scout_profilesMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    scout_type?: Prisma.SortOrder;
    players_recommended?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type scout_profilesSumOrderByAggregateInput = {
    players_recommended?: Prisma.SortOrder;
};
export type Scout_profilesNullableScalarRelationFilter = {
    is?: Prisma.scout_profilesWhereInput | null;
    isNot?: Prisma.scout_profilesWhereInput | null;
};
export type Enumscout_typeFieldUpdateOperationsInput = {
    set?: $Enums.scout_type;
};
export type scout_profilesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.scout_profilesCreateWithoutUsersInput, Prisma.scout_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.scout_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.scout_profilesWhereUniqueInput;
};
export type scout_profilesUncheckedCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.scout_profilesCreateWithoutUsersInput, Prisma.scout_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.scout_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.scout_profilesWhereUniqueInput;
};
export type scout_profilesUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.scout_profilesCreateWithoutUsersInput, Prisma.scout_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.scout_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.scout_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.scout_profilesWhereInput | boolean;
    delete?: Prisma.scout_profilesWhereInput | boolean;
    connect?: Prisma.scout_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.scout_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.scout_profilesUpdateWithoutUsersInput>, Prisma.scout_profilesUncheckedUpdateWithoutUsersInput>;
};
export type scout_profilesUncheckedUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.scout_profilesCreateWithoutUsersInput, Prisma.scout_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.scout_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.scout_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.scout_profilesWhereInput | boolean;
    delete?: Prisma.scout_profilesWhereInput | boolean;
    connect?: Prisma.scout_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.scout_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.scout_profilesUpdateWithoutUsersInput>, Prisma.scout_profilesUncheckedUpdateWithoutUsersInput>;
};
export type scout_profilesCreateWithoutUsersInput = {
    scout_type: $Enums.scout_type;
    players_recommended?: number;
    portfolio_link?: string | null;
};
export type scout_profilesUncheckedCreateWithoutUsersInput = {
    scout_type: $Enums.scout_type;
    players_recommended?: number;
    portfolio_link?: string | null;
};
export type scout_profilesCreateOrConnectWithoutUsersInput = {
    where: Prisma.scout_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.scout_profilesCreateWithoutUsersInput, Prisma.scout_profilesUncheckedCreateWithoutUsersInput>;
};
export type scout_profilesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.scout_profilesUpdateWithoutUsersInput, Prisma.scout_profilesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.scout_profilesCreateWithoutUsersInput, Prisma.scout_profilesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.scout_profilesWhereInput;
};
export type scout_profilesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.scout_profilesWhereInput;
    data: Prisma.XOR<Prisma.scout_profilesUpdateWithoutUsersInput, Prisma.scout_profilesUncheckedUpdateWithoutUsersInput>;
};
export type scout_profilesUpdateWithoutUsersInput = {
    scout_type?: Prisma.Enumscout_typeFieldUpdateOperationsInput | $Enums.scout_type;
    players_recommended?: Prisma.IntFieldUpdateOperationsInput | number;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type scout_profilesUncheckedUpdateWithoutUsersInput = {
    scout_type?: Prisma.Enumscout_typeFieldUpdateOperationsInput | $Enums.scout_type;
    players_recommended?: Prisma.IntFieldUpdateOperationsInput | number;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type scout_profilesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    scout_type?: boolean;
    players_recommended?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["scout_profiles"]>;
export type scout_profilesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    scout_type?: boolean;
    players_recommended?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["scout_profiles"]>;
export type scout_profilesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    scout_type?: boolean;
    players_recommended?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["scout_profiles"]>;
export type scout_profilesSelectScalar = {
    user_id?: boolean;
    scout_type?: boolean;
    players_recommended?: boolean;
    portfolio_link?: boolean;
};
export type scout_profilesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "scout_type" | "players_recommended" | "portfolio_link", ExtArgs["result"]["scout_profiles"]>;
export type scout_profilesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type scout_profilesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type scout_profilesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $scout_profilesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "scout_profiles";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        scout_type: $Enums.scout_type;
        players_recommended: number;
        portfolio_link: string | null;
    }, ExtArgs["result"]["scout_profiles"]>;
    composites: {};
};
export type scout_profilesGetPayload<S extends boolean | null | undefined | scout_profilesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload, S>;
export type scout_profilesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<scout_profilesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Scout_profilesCountAggregateInputType | true;
};
export interface scout_profilesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['scout_profiles'];
        meta: {
            name: 'scout_profiles';
        };
    };
    findUnique<T extends scout_profilesFindUniqueArgs>(args: Prisma.SelectSubset<T, scout_profilesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__scout_profilesClient<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends scout_profilesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, scout_profilesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__scout_profilesClient<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends scout_profilesFindFirstArgs>(args?: Prisma.SelectSubset<T, scout_profilesFindFirstArgs<ExtArgs>>): Prisma.Prisma__scout_profilesClient<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends scout_profilesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, scout_profilesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__scout_profilesClient<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends scout_profilesFindManyArgs>(args?: Prisma.SelectSubset<T, scout_profilesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends scout_profilesCreateArgs>(args: Prisma.SelectSubset<T, scout_profilesCreateArgs<ExtArgs>>): Prisma.Prisma__scout_profilesClient<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends scout_profilesCreateManyArgs>(args?: Prisma.SelectSubset<T, scout_profilesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends scout_profilesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, scout_profilesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends scout_profilesDeleteArgs>(args: Prisma.SelectSubset<T, scout_profilesDeleteArgs<ExtArgs>>): Prisma.Prisma__scout_profilesClient<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends scout_profilesUpdateArgs>(args: Prisma.SelectSubset<T, scout_profilesUpdateArgs<ExtArgs>>): Prisma.Prisma__scout_profilesClient<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends scout_profilesDeleteManyArgs>(args?: Prisma.SelectSubset<T, scout_profilesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends scout_profilesUpdateManyArgs>(args: Prisma.SelectSubset<T, scout_profilesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends scout_profilesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, scout_profilesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends scout_profilesUpsertArgs>(args: Prisma.SelectSubset<T, scout_profilesUpsertArgs<ExtArgs>>): Prisma.Prisma__scout_profilesClient<runtime.Types.Result.GetResult<Prisma.$scout_profilesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends scout_profilesCountArgs>(args?: Prisma.Subset<T, scout_profilesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Scout_profilesCountAggregateOutputType> : number>;
    aggregate<T extends Scout_profilesAggregateArgs>(args: Prisma.Subset<T, Scout_profilesAggregateArgs>): Prisma.PrismaPromise<GetScout_profilesAggregateType<T>>;
    groupBy<T extends scout_profilesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: scout_profilesGroupByArgs['orderBy'];
    } : {
        orderBy?: scout_profilesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, scout_profilesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetScout_profilesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: scout_profilesFieldRefs;
}
export interface Prisma__scout_profilesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface scout_profilesFieldRefs {
    readonly user_id: Prisma.FieldRef<"scout_profiles", 'String'>;
    readonly scout_type: Prisma.FieldRef<"scout_profiles", 'scout_type'>;
    readonly players_recommended: Prisma.FieldRef<"scout_profiles", 'Int'>;
    readonly portfolio_link: Prisma.FieldRef<"scout_profiles", 'String'>;
}
export type scout_profilesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    where: Prisma.scout_profilesWhereUniqueInput;
};
export type scout_profilesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    where: Prisma.scout_profilesWhereUniqueInput;
};
export type scout_profilesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    where?: Prisma.scout_profilesWhereInput;
    orderBy?: Prisma.scout_profilesOrderByWithRelationInput | Prisma.scout_profilesOrderByWithRelationInput[];
    cursor?: Prisma.scout_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Scout_profilesScalarFieldEnum | Prisma.Scout_profilesScalarFieldEnum[];
};
export type scout_profilesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    where?: Prisma.scout_profilesWhereInput;
    orderBy?: Prisma.scout_profilesOrderByWithRelationInput | Prisma.scout_profilesOrderByWithRelationInput[];
    cursor?: Prisma.scout_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Scout_profilesScalarFieldEnum | Prisma.Scout_profilesScalarFieldEnum[];
};
export type scout_profilesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    where?: Prisma.scout_profilesWhereInput;
    orderBy?: Prisma.scout_profilesOrderByWithRelationInput | Prisma.scout_profilesOrderByWithRelationInput[];
    cursor?: Prisma.scout_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Scout_profilesScalarFieldEnum | Prisma.Scout_profilesScalarFieldEnum[];
};
export type scout_profilesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.scout_profilesCreateInput, Prisma.scout_profilesUncheckedCreateInput>;
};
export type scout_profilesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.scout_profilesCreateManyInput | Prisma.scout_profilesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type scout_profilesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    data: Prisma.scout_profilesCreateManyInput | Prisma.scout_profilesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.scout_profilesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type scout_profilesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.scout_profilesUpdateInput, Prisma.scout_profilesUncheckedUpdateInput>;
    where: Prisma.scout_profilesWhereUniqueInput;
};
export type scout_profilesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.scout_profilesUpdateManyMutationInput, Prisma.scout_profilesUncheckedUpdateManyInput>;
    where?: Prisma.scout_profilesWhereInput;
    limit?: number;
};
export type scout_profilesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.scout_profilesUpdateManyMutationInput, Prisma.scout_profilesUncheckedUpdateManyInput>;
    where?: Prisma.scout_profilesWhereInput;
    limit?: number;
    include?: Prisma.scout_profilesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type scout_profilesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    where: Prisma.scout_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.scout_profilesCreateInput, Prisma.scout_profilesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.scout_profilesUpdateInput, Prisma.scout_profilesUncheckedUpdateInput>;
};
export type scout_profilesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
    where: Prisma.scout_profilesWhereUniqueInput;
};
export type scout_profilesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.scout_profilesWhereInput;
    limit?: number;
};
export type scout_profilesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.scout_profilesSelect<ExtArgs> | null;
    omit?: Prisma.scout_profilesOmit<ExtArgs> | null;
    include?: Prisma.scout_profilesInclude<ExtArgs> | null;
};
