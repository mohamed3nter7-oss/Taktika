import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type analyst_profilesModel = runtime.Types.Result.DefaultSelection<Prisma.$analyst_profilesPayload>;
export type AggregateAnalyst_profiles = {
    _count: Analyst_profilesCountAggregateOutputType | null;
    _min: Analyst_profilesMinAggregateOutputType | null;
    _max: Analyst_profilesMaxAggregateOutputType | null;
};
export type Analyst_profilesMinAggregateOutputType = {
    user_id: string | null;
    analyst_type: $Enums.analyst_type | null;
    portfolio_link: string | null;
};
export type Analyst_profilesMaxAggregateOutputType = {
    user_id: string | null;
    analyst_type: $Enums.analyst_type | null;
    portfolio_link: string | null;
};
export type Analyst_profilesCountAggregateOutputType = {
    user_id: number;
    analyst_type: number;
    portfolio_link: number;
    _all: number;
};
export type Analyst_profilesMinAggregateInputType = {
    user_id?: true;
    analyst_type?: true;
    portfolio_link?: true;
};
export type Analyst_profilesMaxAggregateInputType = {
    user_id?: true;
    analyst_type?: true;
    portfolio_link?: true;
};
export type Analyst_profilesCountAggregateInputType = {
    user_id?: true;
    analyst_type?: true;
    portfolio_link?: true;
    _all?: true;
};
export type Analyst_profilesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.analyst_profilesWhereInput;
    orderBy?: Prisma.analyst_profilesOrderByWithRelationInput | Prisma.analyst_profilesOrderByWithRelationInput[];
    cursor?: Prisma.analyst_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Analyst_profilesCountAggregateInputType;
    _min?: Analyst_profilesMinAggregateInputType;
    _max?: Analyst_profilesMaxAggregateInputType;
};
export type GetAnalyst_profilesAggregateType<T extends Analyst_profilesAggregateArgs> = {
    [P in keyof T & keyof AggregateAnalyst_profiles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAnalyst_profiles[P]> : Prisma.GetScalarType<T[P], AggregateAnalyst_profiles[P]>;
};
export type analyst_profilesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.analyst_profilesWhereInput;
    orderBy?: Prisma.analyst_profilesOrderByWithAggregationInput | Prisma.analyst_profilesOrderByWithAggregationInput[];
    by: Prisma.Analyst_profilesScalarFieldEnum[] | Prisma.Analyst_profilesScalarFieldEnum;
    having?: Prisma.analyst_profilesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Analyst_profilesCountAggregateInputType | true;
    _min?: Analyst_profilesMinAggregateInputType;
    _max?: Analyst_profilesMaxAggregateInputType;
};
export type Analyst_profilesGroupByOutputType = {
    user_id: string;
    analyst_type: $Enums.analyst_type;
    portfolio_link: string | null;
    _count: Analyst_profilesCountAggregateOutputType | null;
    _min: Analyst_profilesMinAggregateOutputType | null;
    _max: Analyst_profilesMaxAggregateOutputType | null;
};
export type GetAnalyst_profilesGroupByPayload<T extends analyst_profilesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Analyst_profilesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Analyst_profilesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Analyst_profilesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Analyst_profilesGroupByOutputType[P]>;
}>>;
export type analyst_profilesWhereInput = {
    AND?: Prisma.analyst_profilesWhereInput | Prisma.analyst_profilesWhereInput[];
    OR?: Prisma.analyst_profilesWhereInput[];
    NOT?: Prisma.analyst_profilesWhereInput | Prisma.analyst_profilesWhereInput[];
    user_id?: Prisma.UuidFilter<"analyst_profiles"> | string;
    analyst_type?: Prisma.Enumanalyst_typeFilter<"analyst_profiles"> | $Enums.analyst_type;
    portfolio_link?: Prisma.StringNullableFilter<"analyst_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type analyst_profilesOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    analyst_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type analyst_profilesWhereUniqueInput = Prisma.AtLeast<{
    user_id?: string;
    AND?: Prisma.analyst_profilesWhereInput | Prisma.analyst_profilesWhereInput[];
    OR?: Prisma.analyst_profilesWhereInput[];
    NOT?: Prisma.analyst_profilesWhereInput | Prisma.analyst_profilesWhereInput[];
    analyst_type?: Prisma.Enumanalyst_typeFilter<"analyst_profiles"> | $Enums.analyst_type;
    portfolio_link?: Prisma.StringNullableFilter<"analyst_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "user_id">;
export type analyst_profilesOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    analyst_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.analyst_profilesCountOrderByAggregateInput;
    _max?: Prisma.analyst_profilesMaxOrderByAggregateInput;
    _min?: Prisma.analyst_profilesMinOrderByAggregateInput;
};
export type analyst_profilesScalarWhereWithAggregatesInput = {
    AND?: Prisma.analyst_profilesScalarWhereWithAggregatesInput | Prisma.analyst_profilesScalarWhereWithAggregatesInput[];
    OR?: Prisma.analyst_profilesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.analyst_profilesScalarWhereWithAggregatesInput | Prisma.analyst_profilesScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"analyst_profiles"> | string;
    analyst_type?: Prisma.Enumanalyst_typeWithAggregatesFilter<"analyst_profiles"> | $Enums.analyst_type;
    portfolio_link?: Prisma.StringNullableWithAggregatesFilter<"analyst_profiles"> | string | null;
};
export type analyst_profilesCreateInput = {
    analyst_type: $Enums.analyst_type;
    portfolio_link?: string | null;
    users: Prisma.usersCreateNestedOneWithoutAnalyst_profilesInput;
};
export type analyst_profilesUncheckedCreateInput = {
    user_id: string;
    analyst_type: $Enums.analyst_type;
    portfolio_link?: string | null;
};
export type analyst_profilesUpdateInput = {
    analyst_type?: Prisma.Enumanalyst_typeFieldUpdateOperationsInput | $Enums.analyst_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutAnalyst_profilesNestedInput;
};
export type analyst_profilesUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    analyst_type?: Prisma.Enumanalyst_typeFieldUpdateOperationsInput | $Enums.analyst_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type analyst_profilesCreateManyInput = {
    user_id: string;
    analyst_type: $Enums.analyst_type;
    portfolio_link?: string | null;
};
export type analyst_profilesUpdateManyMutationInput = {
    analyst_type?: Prisma.Enumanalyst_typeFieldUpdateOperationsInput | $Enums.analyst_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type analyst_profilesUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    analyst_type?: Prisma.Enumanalyst_typeFieldUpdateOperationsInput | $Enums.analyst_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type analyst_profilesCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    analyst_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type analyst_profilesMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    analyst_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type analyst_profilesMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    analyst_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type Analyst_profilesNullableScalarRelationFilter = {
    is?: Prisma.analyst_profilesWhereInput | null;
    isNot?: Prisma.analyst_profilesWhereInput | null;
};
export type Enumanalyst_typeFieldUpdateOperationsInput = {
    set?: $Enums.analyst_type;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type analyst_profilesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.analyst_profilesCreateWithoutUsersInput, Prisma.analyst_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.analyst_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.analyst_profilesWhereUniqueInput;
};
export type analyst_profilesUncheckedCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.analyst_profilesCreateWithoutUsersInput, Prisma.analyst_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.analyst_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.analyst_profilesWhereUniqueInput;
};
export type analyst_profilesUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.analyst_profilesCreateWithoutUsersInput, Prisma.analyst_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.analyst_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.analyst_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.analyst_profilesWhereInput | boolean;
    delete?: Prisma.analyst_profilesWhereInput | boolean;
    connect?: Prisma.analyst_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.analyst_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.analyst_profilesUpdateWithoutUsersInput>, Prisma.analyst_profilesUncheckedUpdateWithoutUsersInput>;
};
export type analyst_profilesUncheckedUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.analyst_profilesCreateWithoutUsersInput, Prisma.analyst_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.analyst_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.analyst_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.analyst_profilesWhereInput | boolean;
    delete?: Prisma.analyst_profilesWhereInput | boolean;
    connect?: Prisma.analyst_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.analyst_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.analyst_profilesUpdateWithoutUsersInput>, Prisma.analyst_profilesUncheckedUpdateWithoutUsersInput>;
};
export type analyst_profilesCreateWithoutUsersInput = {
    analyst_type: $Enums.analyst_type;
    portfolio_link?: string | null;
};
export type analyst_profilesUncheckedCreateWithoutUsersInput = {
    analyst_type: $Enums.analyst_type;
    portfolio_link?: string | null;
};
export type analyst_profilesCreateOrConnectWithoutUsersInput = {
    where: Prisma.analyst_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.analyst_profilesCreateWithoutUsersInput, Prisma.analyst_profilesUncheckedCreateWithoutUsersInput>;
};
export type analyst_profilesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.analyst_profilesUpdateWithoutUsersInput, Prisma.analyst_profilesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.analyst_profilesCreateWithoutUsersInput, Prisma.analyst_profilesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.analyst_profilesWhereInput;
};
export type analyst_profilesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.analyst_profilesWhereInput;
    data: Prisma.XOR<Prisma.analyst_profilesUpdateWithoutUsersInput, Prisma.analyst_profilesUncheckedUpdateWithoutUsersInput>;
};
export type analyst_profilesUpdateWithoutUsersInput = {
    analyst_type?: Prisma.Enumanalyst_typeFieldUpdateOperationsInput | $Enums.analyst_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type analyst_profilesUncheckedUpdateWithoutUsersInput = {
    analyst_type?: Prisma.Enumanalyst_typeFieldUpdateOperationsInput | $Enums.analyst_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type analyst_profilesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    analyst_type?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["analyst_profiles"]>;
export type analyst_profilesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    analyst_type?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["analyst_profiles"]>;
export type analyst_profilesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    analyst_type?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["analyst_profiles"]>;
export type analyst_profilesSelectScalar = {
    user_id?: boolean;
    analyst_type?: boolean;
    portfolio_link?: boolean;
};
export type analyst_profilesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "analyst_type" | "portfolio_link", ExtArgs["result"]["analyst_profiles"]>;
export type analyst_profilesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type analyst_profilesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type analyst_profilesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $analyst_profilesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "analyst_profiles";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        analyst_type: $Enums.analyst_type;
        portfolio_link: string | null;
    }, ExtArgs["result"]["analyst_profiles"]>;
    composites: {};
};
export type analyst_profilesGetPayload<S extends boolean | null | undefined | analyst_profilesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload, S>;
export type analyst_profilesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<analyst_profilesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Analyst_profilesCountAggregateInputType | true;
};
export interface analyst_profilesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['analyst_profiles'];
        meta: {
            name: 'analyst_profiles';
        };
    };
    findUnique<T extends analyst_profilesFindUniqueArgs>(args: Prisma.SelectSubset<T, analyst_profilesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__analyst_profilesClient<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends analyst_profilesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, analyst_profilesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__analyst_profilesClient<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends analyst_profilesFindFirstArgs>(args?: Prisma.SelectSubset<T, analyst_profilesFindFirstArgs<ExtArgs>>): Prisma.Prisma__analyst_profilesClient<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends analyst_profilesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, analyst_profilesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__analyst_profilesClient<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends analyst_profilesFindManyArgs>(args?: Prisma.SelectSubset<T, analyst_profilesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends analyst_profilesCreateArgs>(args: Prisma.SelectSubset<T, analyst_profilesCreateArgs<ExtArgs>>): Prisma.Prisma__analyst_profilesClient<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends analyst_profilesCreateManyArgs>(args?: Prisma.SelectSubset<T, analyst_profilesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends analyst_profilesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, analyst_profilesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends analyst_profilesDeleteArgs>(args: Prisma.SelectSubset<T, analyst_profilesDeleteArgs<ExtArgs>>): Prisma.Prisma__analyst_profilesClient<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends analyst_profilesUpdateArgs>(args: Prisma.SelectSubset<T, analyst_profilesUpdateArgs<ExtArgs>>): Prisma.Prisma__analyst_profilesClient<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends analyst_profilesDeleteManyArgs>(args?: Prisma.SelectSubset<T, analyst_profilesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends analyst_profilesUpdateManyArgs>(args: Prisma.SelectSubset<T, analyst_profilesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends analyst_profilesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, analyst_profilesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends analyst_profilesUpsertArgs>(args: Prisma.SelectSubset<T, analyst_profilesUpsertArgs<ExtArgs>>): Prisma.Prisma__analyst_profilesClient<runtime.Types.Result.GetResult<Prisma.$analyst_profilesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends analyst_profilesCountArgs>(args?: Prisma.Subset<T, analyst_profilesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Analyst_profilesCountAggregateOutputType> : number>;
    aggregate<T extends Analyst_profilesAggregateArgs>(args: Prisma.Subset<T, Analyst_profilesAggregateArgs>): Prisma.PrismaPromise<GetAnalyst_profilesAggregateType<T>>;
    groupBy<T extends analyst_profilesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: analyst_profilesGroupByArgs['orderBy'];
    } : {
        orderBy?: analyst_profilesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, analyst_profilesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalyst_profilesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: analyst_profilesFieldRefs;
}
export interface Prisma__analyst_profilesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface analyst_profilesFieldRefs {
    readonly user_id: Prisma.FieldRef<"analyst_profiles", 'String'>;
    readonly analyst_type: Prisma.FieldRef<"analyst_profiles", 'analyst_type'>;
    readonly portfolio_link: Prisma.FieldRef<"analyst_profiles", 'String'>;
}
export type analyst_profilesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    where: Prisma.analyst_profilesWhereUniqueInput;
};
export type analyst_profilesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    where: Prisma.analyst_profilesWhereUniqueInput;
};
export type analyst_profilesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    where?: Prisma.analyst_profilesWhereInput;
    orderBy?: Prisma.analyst_profilesOrderByWithRelationInput | Prisma.analyst_profilesOrderByWithRelationInput[];
    cursor?: Prisma.analyst_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Analyst_profilesScalarFieldEnum | Prisma.Analyst_profilesScalarFieldEnum[];
};
export type analyst_profilesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    where?: Prisma.analyst_profilesWhereInput;
    orderBy?: Prisma.analyst_profilesOrderByWithRelationInput | Prisma.analyst_profilesOrderByWithRelationInput[];
    cursor?: Prisma.analyst_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Analyst_profilesScalarFieldEnum | Prisma.Analyst_profilesScalarFieldEnum[];
};
export type analyst_profilesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    where?: Prisma.analyst_profilesWhereInput;
    orderBy?: Prisma.analyst_profilesOrderByWithRelationInput | Prisma.analyst_profilesOrderByWithRelationInput[];
    cursor?: Prisma.analyst_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Analyst_profilesScalarFieldEnum | Prisma.Analyst_profilesScalarFieldEnum[];
};
export type analyst_profilesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.analyst_profilesCreateInput, Prisma.analyst_profilesUncheckedCreateInput>;
};
export type analyst_profilesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.analyst_profilesCreateManyInput | Prisma.analyst_profilesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type analyst_profilesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    data: Prisma.analyst_profilesCreateManyInput | Prisma.analyst_profilesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.analyst_profilesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type analyst_profilesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.analyst_profilesUpdateInput, Prisma.analyst_profilesUncheckedUpdateInput>;
    where: Prisma.analyst_profilesWhereUniqueInput;
};
export type analyst_profilesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.analyst_profilesUpdateManyMutationInput, Prisma.analyst_profilesUncheckedUpdateManyInput>;
    where?: Prisma.analyst_profilesWhereInput;
    limit?: number;
};
export type analyst_profilesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.analyst_profilesUpdateManyMutationInput, Prisma.analyst_profilesUncheckedUpdateManyInput>;
    where?: Prisma.analyst_profilesWhereInput;
    limit?: number;
    include?: Prisma.analyst_profilesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type analyst_profilesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    where: Prisma.analyst_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.analyst_profilesCreateInput, Prisma.analyst_profilesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.analyst_profilesUpdateInput, Prisma.analyst_profilesUncheckedUpdateInput>;
};
export type analyst_profilesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
    where: Prisma.analyst_profilesWhereUniqueInput;
};
export type analyst_profilesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.analyst_profilesWhereInput;
    limit?: number;
};
export type analyst_profilesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.analyst_profilesSelect<ExtArgs> | null;
    omit?: Prisma.analyst_profilesOmit<ExtArgs> | null;
    include?: Prisma.analyst_profilesInclude<ExtArgs> | null;
};
