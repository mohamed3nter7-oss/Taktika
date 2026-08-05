import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type coach_profilesModel = runtime.Types.Result.DefaultSelection<Prisma.$coach_profilesPayload>;
export type AggregateCoach_profiles = {
    _count: Coach_profilesCountAggregateOutputType | null;
    _min: Coach_profilesMinAggregateOutputType | null;
    _max: Coach_profilesMaxAggregateOutputType | null;
};
export type Coach_profilesMinAggregateOutputType = {
    user_id: string | null;
    coach_type: $Enums.coach_type | null;
    portfolio_link: string | null;
};
export type Coach_profilesMaxAggregateOutputType = {
    user_id: string | null;
    coach_type: $Enums.coach_type | null;
    portfolio_link: string | null;
};
export type Coach_profilesCountAggregateOutputType = {
    user_id: number;
    coach_type: number;
    portfolio_link: number;
    _all: number;
};
export type Coach_profilesMinAggregateInputType = {
    user_id?: true;
    coach_type?: true;
    portfolio_link?: true;
};
export type Coach_profilesMaxAggregateInputType = {
    user_id?: true;
    coach_type?: true;
    portfolio_link?: true;
};
export type Coach_profilesCountAggregateInputType = {
    user_id?: true;
    coach_type?: true;
    portfolio_link?: true;
    _all?: true;
};
export type Coach_profilesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.coach_profilesWhereInput;
    orderBy?: Prisma.coach_profilesOrderByWithRelationInput | Prisma.coach_profilesOrderByWithRelationInput[];
    cursor?: Prisma.coach_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Coach_profilesCountAggregateInputType;
    _min?: Coach_profilesMinAggregateInputType;
    _max?: Coach_profilesMaxAggregateInputType;
};
export type GetCoach_profilesAggregateType<T extends Coach_profilesAggregateArgs> = {
    [P in keyof T & keyof AggregateCoach_profiles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCoach_profiles[P]> : Prisma.GetScalarType<T[P], AggregateCoach_profiles[P]>;
};
export type coach_profilesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.coach_profilesWhereInput;
    orderBy?: Prisma.coach_profilesOrderByWithAggregationInput | Prisma.coach_profilesOrderByWithAggregationInput[];
    by: Prisma.Coach_profilesScalarFieldEnum[] | Prisma.Coach_profilesScalarFieldEnum;
    having?: Prisma.coach_profilesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Coach_profilesCountAggregateInputType | true;
    _min?: Coach_profilesMinAggregateInputType;
    _max?: Coach_profilesMaxAggregateInputType;
};
export type Coach_profilesGroupByOutputType = {
    user_id: string;
    coach_type: $Enums.coach_type;
    portfolio_link: string | null;
    _count: Coach_profilesCountAggregateOutputType | null;
    _min: Coach_profilesMinAggregateOutputType | null;
    _max: Coach_profilesMaxAggregateOutputType | null;
};
export type GetCoach_profilesGroupByPayload<T extends coach_profilesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Coach_profilesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Coach_profilesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Coach_profilesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Coach_profilesGroupByOutputType[P]>;
}>>;
export type coach_profilesWhereInput = {
    AND?: Prisma.coach_profilesWhereInput | Prisma.coach_profilesWhereInput[];
    OR?: Prisma.coach_profilesWhereInput[];
    NOT?: Prisma.coach_profilesWhereInput | Prisma.coach_profilesWhereInput[];
    user_id?: Prisma.UuidFilter<"coach_profiles"> | string;
    coach_type?: Prisma.Enumcoach_typeFilter<"coach_profiles"> | $Enums.coach_type;
    portfolio_link?: Prisma.StringNullableFilter<"coach_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type coach_profilesOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    coach_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type coach_profilesWhereUniqueInput = Prisma.AtLeast<{
    user_id?: string;
    AND?: Prisma.coach_profilesWhereInput | Prisma.coach_profilesWhereInput[];
    OR?: Prisma.coach_profilesWhereInput[];
    NOT?: Prisma.coach_profilesWhereInput | Prisma.coach_profilesWhereInput[];
    coach_type?: Prisma.Enumcoach_typeFilter<"coach_profiles"> | $Enums.coach_type;
    portfolio_link?: Prisma.StringNullableFilter<"coach_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "user_id">;
export type coach_profilesOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    coach_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.coach_profilesCountOrderByAggregateInput;
    _max?: Prisma.coach_profilesMaxOrderByAggregateInput;
    _min?: Prisma.coach_profilesMinOrderByAggregateInput;
};
export type coach_profilesScalarWhereWithAggregatesInput = {
    AND?: Prisma.coach_profilesScalarWhereWithAggregatesInput | Prisma.coach_profilesScalarWhereWithAggregatesInput[];
    OR?: Prisma.coach_profilesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.coach_profilesScalarWhereWithAggregatesInput | Prisma.coach_profilesScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"coach_profiles"> | string;
    coach_type?: Prisma.Enumcoach_typeWithAggregatesFilter<"coach_profiles"> | $Enums.coach_type;
    portfolio_link?: Prisma.StringNullableWithAggregatesFilter<"coach_profiles"> | string | null;
};
export type coach_profilesCreateInput = {
    coach_type: $Enums.coach_type;
    portfolio_link?: string | null;
    users: Prisma.usersCreateNestedOneWithoutCoach_profilesInput;
};
export type coach_profilesUncheckedCreateInput = {
    user_id: string;
    coach_type: $Enums.coach_type;
    portfolio_link?: string | null;
};
export type coach_profilesUpdateInput = {
    coach_type?: Prisma.Enumcoach_typeFieldUpdateOperationsInput | $Enums.coach_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutCoach_profilesNestedInput;
};
export type coach_profilesUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    coach_type?: Prisma.Enumcoach_typeFieldUpdateOperationsInput | $Enums.coach_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type coach_profilesCreateManyInput = {
    user_id: string;
    coach_type: $Enums.coach_type;
    portfolio_link?: string | null;
};
export type coach_profilesUpdateManyMutationInput = {
    coach_type?: Prisma.Enumcoach_typeFieldUpdateOperationsInput | $Enums.coach_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type coach_profilesUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    coach_type?: Prisma.Enumcoach_typeFieldUpdateOperationsInput | $Enums.coach_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type coach_profilesCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    coach_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type coach_profilesMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    coach_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type coach_profilesMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    coach_type?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type Coach_profilesNullableScalarRelationFilter = {
    is?: Prisma.coach_profilesWhereInput | null;
    isNot?: Prisma.coach_profilesWhereInput | null;
};
export type Enumcoach_typeFieldUpdateOperationsInput = {
    set?: $Enums.coach_type;
};
export type coach_profilesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.coach_profilesCreateWithoutUsersInput, Prisma.coach_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.coach_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.coach_profilesWhereUniqueInput;
};
export type coach_profilesUncheckedCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.coach_profilesCreateWithoutUsersInput, Prisma.coach_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.coach_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.coach_profilesWhereUniqueInput;
};
export type coach_profilesUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.coach_profilesCreateWithoutUsersInput, Prisma.coach_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.coach_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.coach_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.coach_profilesWhereInput | boolean;
    delete?: Prisma.coach_profilesWhereInput | boolean;
    connect?: Prisma.coach_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.coach_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.coach_profilesUpdateWithoutUsersInput>, Prisma.coach_profilesUncheckedUpdateWithoutUsersInput>;
};
export type coach_profilesUncheckedUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.coach_profilesCreateWithoutUsersInput, Prisma.coach_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.coach_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.coach_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.coach_profilesWhereInput | boolean;
    delete?: Prisma.coach_profilesWhereInput | boolean;
    connect?: Prisma.coach_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.coach_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.coach_profilesUpdateWithoutUsersInput>, Prisma.coach_profilesUncheckedUpdateWithoutUsersInput>;
};
export type coach_profilesCreateWithoutUsersInput = {
    coach_type: $Enums.coach_type;
    portfolio_link?: string | null;
};
export type coach_profilesUncheckedCreateWithoutUsersInput = {
    coach_type: $Enums.coach_type;
    portfolio_link?: string | null;
};
export type coach_profilesCreateOrConnectWithoutUsersInput = {
    where: Prisma.coach_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.coach_profilesCreateWithoutUsersInput, Prisma.coach_profilesUncheckedCreateWithoutUsersInput>;
};
export type coach_profilesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.coach_profilesUpdateWithoutUsersInput, Prisma.coach_profilesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.coach_profilesCreateWithoutUsersInput, Prisma.coach_profilesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.coach_profilesWhereInput;
};
export type coach_profilesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.coach_profilesWhereInput;
    data: Prisma.XOR<Prisma.coach_profilesUpdateWithoutUsersInput, Prisma.coach_profilesUncheckedUpdateWithoutUsersInput>;
};
export type coach_profilesUpdateWithoutUsersInput = {
    coach_type?: Prisma.Enumcoach_typeFieldUpdateOperationsInput | $Enums.coach_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type coach_profilesUncheckedUpdateWithoutUsersInput = {
    coach_type?: Prisma.Enumcoach_typeFieldUpdateOperationsInput | $Enums.coach_type;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type coach_profilesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    coach_type?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["coach_profiles"]>;
export type coach_profilesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    coach_type?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["coach_profiles"]>;
export type coach_profilesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    coach_type?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["coach_profiles"]>;
export type coach_profilesSelectScalar = {
    user_id?: boolean;
    coach_type?: boolean;
    portfolio_link?: boolean;
};
export type coach_profilesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "coach_type" | "portfolio_link", ExtArgs["result"]["coach_profiles"]>;
export type coach_profilesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type coach_profilesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type coach_profilesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $coach_profilesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "coach_profiles";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        coach_type: $Enums.coach_type;
        portfolio_link: string | null;
    }, ExtArgs["result"]["coach_profiles"]>;
    composites: {};
};
export type coach_profilesGetPayload<S extends boolean | null | undefined | coach_profilesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload, S>;
export type coach_profilesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<coach_profilesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Coach_profilesCountAggregateInputType | true;
};
export interface coach_profilesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['coach_profiles'];
        meta: {
            name: 'coach_profiles';
        };
    };
    findUnique<T extends coach_profilesFindUniqueArgs>(args: Prisma.SelectSubset<T, coach_profilesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__coach_profilesClient<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends coach_profilesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, coach_profilesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__coach_profilesClient<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends coach_profilesFindFirstArgs>(args?: Prisma.SelectSubset<T, coach_profilesFindFirstArgs<ExtArgs>>): Prisma.Prisma__coach_profilesClient<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends coach_profilesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, coach_profilesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__coach_profilesClient<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends coach_profilesFindManyArgs>(args?: Prisma.SelectSubset<T, coach_profilesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends coach_profilesCreateArgs>(args: Prisma.SelectSubset<T, coach_profilesCreateArgs<ExtArgs>>): Prisma.Prisma__coach_profilesClient<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends coach_profilesCreateManyArgs>(args?: Prisma.SelectSubset<T, coach_profilesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends coach_profilesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, coach_profilesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends coach_profilesDeleteArgs>(args: Prisma.SelectSubset<T, coach_profilesDeleteArgs<ExtArgs>>): Prisma.Prisma__coach_profilesClient<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends coach_profilesUpdateArgs>(args: Prisma.SelectSubset<T, coach_profilesUpdateArgs<ExtArgs>>): Prisma.Prisma__coach_profilesClient<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends coach_profilesDeleteManyArgs>(args?: Prisma.SelectSubset<T, coach_profilesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends coach_profilesUpdateManyArgs>(args: Prisma.SelectSubset<T, coach_profilesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends coach_profilesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, coach_profilesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends coach_profilesUpsertArgs>(args: Prisma.SelectSubset<T, coach_profilesUpsertArgs<ExtArgs>>): Prisma.Prisma__coach_profilesClient<runtime.Types.Result.GetResult<Prisma.$coach_profilesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends coach_profilesCountArgs>(args?: Prisma.Subset<T, coach_profilesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Coach_profilesCountAggregateOutputType> : number>;
    aggregate<T extends Coach_profilesAggregateArgs>(args: Prisma.Subset<T, Coach_profilesAggregateArgs>): Prisma.PrismaPromise<GetCoach_profilesAggregateType<T>>;
    groupBy<T extends coach_profilesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: coach_profilesGroupByArgs['orderBy'];
    } : {
        orderBy?: coach_profilesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, coach_profilesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCoach_profilesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: coach_profilesFieldRefs;
}
export interface Prisma__coach_profilesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface coach_profilesFieldRefs {
    readonly user_id: Prisma.FieldRef<"coach_profiles", 'String'>;
    readonly coach_type: Prisma.FieldRef<"coach_profiles", 'coach_type'>;
    readonly portfolio_link: Prisma.FieldRef<"coach_profiles", 'String'>;
}
export type coach_profilesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    where: Prisma.coach_profilesWhereUniqueInput;
};
export type coach_profilesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    where: Prisma.coach_profilesWhereUniqueInput;
};
export type coach_profilesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    where?: Prisma.coach_profilesWhereInput;
    orderBy?: Prisma.coach_profilesOrderByWithRelationInput | Prisma.coach_profilesOrderByWithRelationInput[];
    cursor?: Prisma.coach_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Coach_profilesScalarFieldEnum | Prisma.Coach_profilesScalarFieldEnum[];
};
export type coach_profilesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    where?: Prisma.coach_profilesWhereInput;
    orderBy?: Prisma.coach_profilesOrderByWithRelationInput | Prisma.coach_profilesOrderByWithRelationInput[];
    cursor?: Prisma.coach_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Coach_profilesScalarFieldEnum | Prisma.Coach_profilesScalarFieldEnum[];
};
export type coach_profilesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    where?: Prisma.coach_profilesWhereInput;
    orderBy?: Prisma.coach_profilesOrderByWithRelationInput | Prisma.coach_profilesOrderByWithRelationInput[];
    cursor?: Prisma.coach_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Coach_profilesScalarFieldEnum | Prisma.Coach_profilesScalarFieldEnum[];
};
export type coach_profilesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.coach_profilesCreateInput, Prisma.coach_profilesUncheckedCreateInput>;
};
export type coach_profilesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.coach_profilesCreateManyInput | Prisma.coach_profilesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type coach_profilesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    data: Prisma.coach_profilesCreateManyInput | Prisma.coach_profilesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.coach_profilesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type coach_profilesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.coach_profilesUpdateInput, Prisma.coach_profilesUncheckedUpdateInput>;
    where: Prisma.coach_profilesWhereUniqueInput;
};
export type coach_profilesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.coach_profilesUpdateManyMutationInput, Prisma.coach_profilesUncheckedUpdateManyInput>;
    where?: Prisma.coach_profilesWhereInput;
    limit?: number;
};
export type coach_profilesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.coach_profilesUpdateManyMutationInput, Prisma.coach_profilesUncheckedUpdateManyInput>;
    where?: Prisma.coach_profilesWhereInput;
    limit?: number;
    include?: Prisma.coach_profilesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type coach_profilesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    where: Prisma.coach_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.coach_profilesCreateInput, Prisma.coach_profilesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.coach_profilesUpdateInput, Prisma.coach_profilesUncheckedUpdateInput>;
};
export type coach_profilesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
    where: Prisma.coach_profilesWhereUniqueInput;
};
export type coach_profilesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.coach_profilesWhereInput;
    limit?: number;
};
export type coach_profilesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.coach_profilesSelect<ExtArgs> | null;
    omit?: Prisma.coach_profilesOmit<ExtArgs> | null;
    include?: Prisma.coach_profilesInclude<ExtArgs> | null;
};
