import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type therapist_profilesModel = runtime.Types.Result.DefaultSelection<Prisma.$therapist_profilesPayload>;
export type AggregateTherapist_profiles = {
    _count: Therapist_profilesCountAggregateOutputType | null;
    _min: Therapist_profilesMinAggregateOutputType | null;
    _max: Therapist_profilesMaxAggregateOutputType | null;
};
export type Therapist_profilesMinAggregateOutputType = {
    user_id: string | null;
    specialization: string | null;
    portfolio_link: string | null;
};
export type Therapist_profilesMaxAggregateOutputType = {
    user_id: string | null;
    specialization: string | null;
    portfolio_link: string | null;
};
export type Therapist_profilesCountAggregateOutputType = {
    user_id: number;
    specialization: number;
    portfolio_link: number;
    _all: number;
};
export type Therapist_profilesMinAggregateInputType = {
    user_id?: true;
    specialization?: true;
    portfolio_link?: true;
};
export type Therapist_profilesMaxAggregateInputType = {
    user_id?: true;
    specialization?: true;
    portfolio_link?: true;
};
export type Therapist_profilesCountAggregateInputType = {
    user_id?: true;
    specialization?: true;
    portfolio_link?: true;
    _all?: true;
};
export type Therapist_profilesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.therapist_profilesWhereInput;
    orderBy?: Prisma.therapist_profilesOrderByWithRelationInput | Prisma.therapist_profilesOrderByWithRelationInput[];
    cursor?: Prisma.therapist_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Therapist_profilesCountAggregateInputType;
    _min?: Therapist_profilesMinAggregateInputType;
    _max?: Therapist_profilesMaxAggregateInputType;
};
export type GetTherapist_profilesAggregateType<T extends Therapist_profilesAggregateArgs> = {
    [P in keyof T & keyof AggregateTherapist_profiles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTherapist_profiles[P]> : Prisma.GetScalarType<T[P], AggregateTherapist_profiles[P]>;
};
export type therapist_profilesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.therapist_profilesWhereInput;
    orderBy?: Prisma.therapist_profilesOrderByWithAggregationInput | Prisma.therapist_profilesOrderByWithAggregationInput[];
    by: Prisma.Therapist_profilesScalarFieldEnum[] | Prisma.Therapist_profilesScalarFieldEnum;
    having?: Prisma.therapist_profilesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Therapist_profilesCountAggregateInputType | true;
    _min?: Therapist_profilesMinAggregateInputType;
    _max?: Therapist_profilesMaxAggregateInputType;
};
export type Therapist_profilesGroupByOutputType = {
    user_id: string;
    specialization: string | null;
    portfolio_link: string | null;
    _count: Therapist_profilesCountAggregateOutputType | null;
    _min: Therapist_profilesMinAggregateOutputType | null;
    _max: Therapist_profilesMaxAggregateOutputType | null;
};
export type GetTherapist_profilesGroupByPayload<T extends therapist_profilesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Therapist_profilesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Therapist_profilesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Therapist_profilesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Therapist_profilesGroupByOutputType[P]>;
}>>;
export type therapist_profilesWhereInput = {
    AND?: Prisma.therapist_profilesWhereInput | Prisma.therapist_profilesWhereInput[];
    OR?: Prisma.therapist_profilesWhereInput[];
    NOT?: Prisma.therapist_profilesWhereInput | Prisma.therapist_profilesWhereInput[];
    user_id?: Prisma.UuidFilter<"therapist_profiles"> | string;
    specialization?: Prisma.StringNullableFilter<"therapist_profiles"> | string | null;
    portfolio_link?: Prisma.StringNullableFilter<"therapist_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type therapist_profilesOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    specialization?: Prisma.SortOrderInput | Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type therapist_profilesWhereUniqueInput = Prisma.AtLeast<{
    user_id?: string;
    AND?: Prisma.therapist_profilesWhereInput | Prisma.therapist_profilesWhereInput[];
    OR?: Prisma.therapist_profilesWhereInput[];
    NOT?: Prisma.therapist_profilesWhereInput | Prisma.therapist_profilesWhereInput[];
    specialization?: Prisma.StringNullableFilter<"therapist_profiles"> | string | null;
    portfolio_link?: Prisma.StringNullableFilter<"therapist_profiles"> | string | null;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "user_id">;
export type therapist_profilesOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    specialization?: Prisma.SortOrderInput | Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.therapist_profilesCountOrderByAggregateInput;
    _max?: Prisma.therapist_profilesMaxOrderByAggregateInput;
    _min?: Prisma.therapist_profilesMinOrderByAggregateInput;
};
export type therapist_profilesScalarWhereWithAggregatesInput = {
    AND?: Prisma.therapist_profilesScalarWhereWithAggregatesInput | Prisma.therapist_profilesScalarWhereWithAggregatesInput[];
    OR?: Prisma.therapist_profilesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.therapist_profilesScalarWhereWithAggregatesInput | Prisma.therapist_profilesScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"therapist_profiles"> | string;
    specialization?: Prisma.StringNullableWithAggregatesFilter<"therapist_profiles"> | string | null;
    portfolio_link?: Prisma.StringNullableWithAggregatesFilter<"therapist_profiles"> | string | null;
};
export type therapist_profilesCreateInput = {
    specialization?: string | null;
    portfolio_link?: string | null;
    users: Prisma.usersCreateNestedOneWithoutTherapist_profilesInput;
};
export type therapist_profilesUncheckedCreateInput = {
    user_id: string;
    specialization?: string | null;
    portfolio_link?: string | null;
};
export type therapist_profilesUpdateInput = {
    specialization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutTherapist_profilesNestedInput;
};
export type therapist_profilesUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    specialization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type therapist_profilesCreateManyInput = {
    user_id: string;
    specialization?: string | null;
    portfolio_link?: string | null;
};
export type therapist_profilesUpdateManyMutationInput = {
    specialization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type therapist_profilesUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    specialization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type therapist_profilesCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    specialization?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type therapist_profilesMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    specialization?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type therapist_profilesMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    specialization?: Prisma.SortOrder;
    portfolio_link?: Prisma.SortOrder;
};
export type Therapist_profilesNullableScalarRelationFilter = {
    is?: Prisma.therapist_profilesWhereInput | null;
    isNot?: Prisma.therapist_profilesWhereInput | null;
};
export type therapist_profilesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.therapist_profilesCreateWithoutUsersInput, Prisma.therapist_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.therapist_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.therapist_profilesWhereUniqueInput;
};
export type therapist_profilesUncheckedCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.therapist_profilesCreateWithoutUsersInput, Prisma.therapist_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.therapist_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.therapist_profilesWhereUniqueInput;
};
export type therapist_profilesUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.therapist_profilesCreateWithoutUsersInput, Prisma.therapist_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.therapist_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.therapist_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.therapist_profilesWhereInput | boolean;
    delete?: Prisma.therapist_profilesWhereInput | boolean;
    connect?: Prisma.therapist_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.therapist_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.therapist_profilesUpdateWithoutUsersInput>, Prisma.therapist_profilesUncheckedUpdateWithoutUsersInput>;
};
export type therapist_profilesUncheckedUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.therapist_profilesCreateWithoutUsersInput, Prisma.therapist_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.therapist_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.therapist_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.therapist_profilesWhereInput | boolean;
    delete?: Prisma.therapist_profilesWhereInput | boolean;
    connect?: Prisma.therapist_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.therapist_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.therapist_profilesUpdateWithoutUsersInput>, Prisma.therapist_profilesUncheckedUpdateWithoutUsersInput>;
};
export type therapist_profilesCreateWithoutUsersInput = {
    specialization?: string | null;
    portfolio_link?: string | null;
};
export type therapist_profilesUncheckedCreateWithoutUsersInput = {
    specialization?: string | null;
    portfolio_link?: string | null;
};
export type therapist_profilesCreateOrConnectWithoutUsersInput = {
    where: Prisma.therapist_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.therapist_profilesCreateWithoutUsersInput, Prisma.therapist_profilesUncheckedCreateWithoutUsersInput>;
};
export type therapist_profilesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.therapist_profilesUpdateWithoutUsersInput, Prisma.therapist_profilesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.therapist_profilesCreateWithoutUsersInput, Prisma.therapist_profilesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.therapist_profilesWhereInput;
};
export type therapist_profilesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.therapist_profilesWhereInput;
    data: Prisma.XOR<Prisma.therapist_profilesUpdateWithoutUsersInput, Prisma.therapist_profilesUncheckedUpdateWithoutUsersInput>;
};
export type therapist_profilesUpdateWithoutUsersInput = {
    specialization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type therapist_profilesUncheckedUpdateWithoutUsersInput = {
    specialization?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    portfolio_link?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type therapist_profilesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    specialization?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["therapist_profiles"]>;
export type therapist_profilesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    specialization?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["therapist_profiles"]>;
export type therapist_profilesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    specialization?: boolean;
    portfolio_link?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["therapist_profiles"]>;
export type therapist_profilesSelectScalar = {
    user_id?: boolean;
    specialization?: boolean;
    portfolio_link?: boolean;
};
export type therapist_profilesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "specialization" | "portfolio_link", ExtArgs["result"]["therapist_profiles"]>;
export type therapist_profilesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type therapist_profilesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type therapist_profilesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $therapist_profilesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "therapist_profiles";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        specialization: string | null;
        portfolio_link: string | null;
    }, ExtArgs["result"]["therapist_profiles"]>;
    composites: {};
};
export type therapist_profilesGetPayload<S extends boolean | null | undefined | therapist_profilesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload, S>;
export type therapist_profilesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<therapist_profilesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Therapist_profilesCountAggregateInputType | true;
};
export interface therapist_profilesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['therapist_profiles'];
        meta: {
            name: 'therapist_profiles';
        };
    };
    findUnique<T extends therapist_profilesFindUniqueArgs>(args: Prisma.SelectSubset<T, therapist_profilesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__therapist_profilesClient<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends therapist_profilesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, therapist_profilesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__therapist_profilesClient<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends therapist_profilesFindFirstArgs>(args?: Prisma.SelectSubset<T, therapist_profilesFindFirstArgs<ExtArgs>>): Prisma.Prisma__therapist_profilesClient<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends therapist_profilesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, therapist_profilesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__therapist_profilesClient<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends therapist_profilesFindManyArgs>(args?: Prisma.SelectSubset<T, therapist_profilesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends therapist_profilesCreateArgs>(args: Prisma.SelectSubset<T, therapist_profilesCreateArgs<ExtArgs>>): Prisma.Prisma__therapist_profilesClient<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends therapist_profilesCreateManyArgs>(args?: Prisma.SelectSubset<T, therapist_profilesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends therapist_profilesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, therapist_profilesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends therapist_profilesDeleteArgs>(args: Prisma.SelectSubset<T, therapist_profilesDeleteArgs<ExtArgs>>): Prisma.Prisma__therapist_profilesClient<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends therapist_profilesUpdateArgs>(args: Prisma.SelectSubset<T, therapist_profilesUpdateArgs<ExtArgs>>): Prisma.Prisma__therapist_profilesClient<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends therapist_profilesDeleteManyArgs>(args?: Prisma.SelectSubset<T, therapist_profilesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends therapist_profilesUpdateManyArgs>(args: Prisma.SelectSubset<T, therapist_profilesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends therapist_profilesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, therapist_profilesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends therapist_profilesUpsertArgs>(args: Prisma.SelectSubset<T, therapist_profilesUpsertArgs<ExtArgs>>): Prisma.Prisma__therapist_profilesClient<runtime.Types.Result.GetResult<Prisma.$therapist_profilesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends therapist_profilesCountArgs>(args?: Prisma.Subset<T, therapist_profilesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Therapist_profilesCountAggregateOutputType> : number>;
    aggregate<T extends Therapist_profilesAggregateArgs>(args: Prisma.Subset<T, Therapist_profilesAggregateArgs>): Prisma.PrismaPromise<GetTherapist_profilesAggregateType<T>>;
    groupBy<T extends therapist_profilesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: therapist_profilesGroupByArgs['orderBy'];
    } : {
        orderBy?: therapist_profilesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, therapist_profilesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTherapist_profilesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: therapist_profilesFieldRefs;
}
export interface Prisma__therapist_profilesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface therapist_profilesFieldRefs {
    readonly user_id: Prisma.FieldRef<"therapist_profiles", 'String'>;
    readonly specialization: Prisma.FieldRef<"therapist_profiles", 'String'>;
    readonly portfolio_link: Prisma.FieldRef<"therapist_profiles", 'String'>;
}
export type therapist_profilesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    where: Prisma.therapist_profilesWhereUniqueInput;
};
export type therapist_profilesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    where: Prisma.therapist_profilesWhereUniqueInput;
};
export type therapist_profilesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    where?: Prisma.therapist_profilesWhereInput;
    orderBy?: Prisma.therapist_profilesOrderByWithRelationInput | Prisma.therapist_profilesOrderByWithRelationInput[];
    cursor?: Prisma.therapist_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Therapist_profilesScalarFieldEnum | Prisma.Therapist_profilesScalarFieldEnum[];
};
export type therapist_profilesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    where?: Prisma.therapist_profilesWhereInput;
    orderBy?: Prisma.therapist_profilesOrderByWithRelationInput | Prisma.therapist_profilesOrderByWithRelationInput[];
    cursor?: Prisma.therapist_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Therapist_profilesScalarFieldEnum | Prisma.Therapist_profilesScalarFieldEnum[];
};
export type therapist_profilesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    where?: Prisma.therapist_profilesWhereInput;
    orderBy?: Prisma.therapist_profilesOrderByWithRelationInput | Prisma.therapist_profilesOrderByWithRelationInput[];
    cursor?: Prisma.therapist_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Therapist_profilesScalarFieldEnum | Prisma.Therapist_profilesScalarFieldEnum[];
};
export type therapist_profilesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.therapist_profilesCreateInput, Prisma.therapist_profilesUncheckedCreateInput>;
};
export type therapist_profilesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.therapist_profilesCreateManyInput | Prisma.therapist_profilesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type therapist_profilesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    data: Prisma.therapist_profilesCreateManyInput | Prisma.therapist_profilesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.therapist_profilesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type therapist_profilesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.therapist_profilesUpdateInput, Prisma.therapist_profilesUncheckedUpdateInput>;
    where: Prisma.therapist_profilesWhereUniqueInput;
};
export type therapist_profilesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.therapist_profilesUpdateManyMutationInput, Prisma.therapist_profilesUncheckedUpdateManyInput>;
    where?: Prisma.therapist_profilesWhereInput;
    limit?: number;
};
export type therapist_profilesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.therapist_profilesUpdateManyMutationInput, Prisma.therapist_profilesUncheckedUpdateManyInput>;
    where?: Prisma.therapist_profilesWhereInput;
    limit?: number;
    include?: Prisma.therapist_profilesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type therapist_profilesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    where: Prisma.therapist_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.therapist_profilesCreateInput, Prisma.therapist_profilesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.therapist_profilesUpdateInput, Prisma.therapist_profilesUncheckedUpdateInput>;
};
export type therapist_profilesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
    where: Prisma.therapist_profilesWhereUniqueInput;
};
export type therapist_profilesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.therapist_profilesWhereInput;
    limit?: number;
};
export type therapist_profilesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.therapist_profilesSelect<ExtArgs> | null;
    omit?: Prisma.therapist_profilesOmit<ExtArgs> | null;
    include?: Prisma.therapist_profilesInclude<ExtArgs> | null;
};
