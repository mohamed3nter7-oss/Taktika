import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type certificationsModel = runtime.Types.Result.DefaultSelection<Prisma.$certificationsPayload>;
export type AggregateCertifications = {
    _count: CertificationsCountAggregateOutputType | null;
    _min: CertificationsMinAggregateOutputType | null;
    _max: CertificationsMaxAggregateOutputType | null;
};
export type CertificationsMinAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    title: string | null;
    image_url: string | null;
    issued_by: string | null;
    issued_date: Date | null;
    created_at: Date | null;
};
export type CertificationsMaxAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    title: string | null;
    image_url: string | null;
    issued_by: string | null;
    issued_date: Date | null;
    created_at: Date | null;
};
export type CertificationsCountAggregateOutputType = {
    id: number;
    user_id: number;
    title: number;
    image_url: number;
    issued_by: number;
    issued_date: number;
    created_at: number;
    _all: number;
};
export type CertificationsMinAggregateInputType = {
    id?: true;
    user_id?: true;
    title?: true;
    image_url?: true;
    issued_by?: true;
    issued_date?: true;
    created_at?: true;
};
export type CertificationsMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    title?: true;
    image_url?: true;
    issued_by?: true;
    issued_date?: true;
    created_at?: true;
};
export type CertificationsCountAggregateInputType = {
    id?: true;
    user_id?: true;
    title?: true;
    image_url?: true;
    issued_by?: true;
    issued_date?: true;
    created_at?: true;
    _all?: true;
};
export type CertificationsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.certificationsWhereInput;
    orderBy?: Prisma.certificationsOrderByWithRelationInput | Prisma.certificationsOrderByWithRelationInput[];
    cursor?: Prisma.certificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CertificationsCountAggregateInputType;
    _min?: CertificationsMinAggregateInputType;
    _max?: CertificationsMaxAggregateInputType;
};
export type GetCertificationsAggregateType<T extends CertificationsAggregateArgs> = {
    [P in keyof T & keyof AggregateCertifications]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCertifications[P]> : Prisma.GetScalarType<T[P], AggregateCertifications[P]>;
};
export type certificationsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.certificationsWhereInput;
    orderBy?: Prisma.certificationsOrderByWithAggregationInput | Prisma.certificationsOrderByWithAggregationInput[];
    by: Prisma.CertificationsScalarFieldEnum[] | Prisma.CertificationsScalarFieldEnum;
    having?: Prisma.certificationsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CertificationsCountAggregateInputType | true;
    _min?: CertificationsMinAggregateInputType;
    _max?: CertificationsMaxAggregateInputType;
};
export type CertificationsGroupByOutputType = {
    id: string;
    user_id: string;
    title: string;
    image_url: string;
    issued_by: string | null;
    issued_date: Date | null;
    created_at: Date;
    _count: CertificationsCountAggregateOutputType | null;
    _min: CertificationsMinAggregateOutputType | null;
    _max: CertificationsMaxAggregateOutputType | null;
};
export type GetCertificationsGroupByPayload<T extends certificationsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CertificationsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CertificationsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CertificationsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CertificationsGroupByOutputType[P]>;
}>>;
export type certificationsWhereInput = {
    AND?: Prisma.certificationsWhereInput | Prisma.certificationsWhereInput[];
    OR?: Prisma.certificationsWhereInput[];
    NOT?: Prisma.certificationsWhereInput | Prisma.certificationsWhereInput[];
    id?: Prisma.UuidFilter<"certifications"> | string;
    user_id?: Prisma.UuidFilter<"certifications"> | string;
    title?: Prisma.StringFilter<"certifications"> | string;
    image_url?: Prisma.StringFilter<"certifications"> | string;
    issued_by?: Prisma.StringNullableFilter<"certifications"> | string | null;
    issued_date?: Prisma.DateTimeNullableFilter<"certifications"> | Date | string | null;
    created_at?: Prisma.DateTimeFilter<"certifications"> | Date | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type certificationsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    issued_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    issued_date?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type certificationsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.certificationsWhereInput | Prisma.certificationsWhereInput[];
    OR?: Prisma.certificationsWhereInput[];
    NOT?: Prisma.certificationsWhereInput | Prisma.certificationsWhereInput[];
    user_id?: Prisma.UuidFilter<"certifications"> | string;
    title?: Prisma.StringFilter<"certifications"> | string;
    image_url?: Prisma.StringFilter<"certifications"> | string;
    issued_by?: Prisma.StringNullableFilter<"certifications"> | string | null;
    issued_date?: Prisma.DateTimeNullableFilter<"certifications"> | Date | string | null;
    created_at?: Prisma.DateTimeFilter<"certifications"> | Date | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "id">;
export type certificationsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    issued_by?: Prisma.SortOrderInput | Prisma.SortOrder;
    issued_date?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.certificationsCountOrderByAggregateInput;
    _max?: Prisma.certificationsMaxOrderByAggregateInput;
    _min?: Prisma.certificationsMinOrderByAggregateInput;
};
export type certificationsScalarWhereWithAggregatesInput = {
    AND?: Prisma.certificationsScalarWhereWithAggregatesInput | Prisma.certificationsScalarWhereWithAggregatesInput[];
    OR?: Prisma.certificationsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.certificationsScalarWhereWithAggregatesInput | Prisma.certificationsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"certifications"> | string;
    user_id?: Prisma.UuidWithAggregatesFilter<"certifications"> | string;
    title?: Prisma.StringWithAggregatesFilter<"certifications"> | string;
    image_url?: Prisma.StringWithAggregatesFilter<"certifications"> | string;
    issued_by?: Prisma.StringNullableWithAggregatesFilter<"certifications"> | string | null;
    issued_date?: Prisma.DateTimeNullableWithAggregatesFilter<"certifications"> | Date | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"certifications"> | Date | string;
};
export type certificationsCreateInput = {
    id?: string;
    title: string;
    image_url: string;
    issued_by?: string | null;
    issued_date?: Date | string | null;
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutCertificationsInput;
};
export type certificationsUncheckedCreateInput = {
    id?: string;
    user_id: string;
    title: string;
    image_url: string;
    issued_by?: string | null;
    issued_date?: Date | string | null;
    created_at?: Date | string;
};
export type certificationsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    issued_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issued_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutCertificationsNestedInput;
};
export type certificationsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    issued_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issued_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type certificationsCreateManyInput = {
    id?: string;
    user_id: string;
    title: string;
    image_url: string;
    issued_by?: string | null;
    issued_date?: Date | string | null;
    created_at?: Date | string;
};
export type certificationsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    issued_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issued_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type certificationsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    issued_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issued_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type certificationsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    issued_by?: Prisma.SortOrder;
    issued_date?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type certificationsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    issued_by?: Prisma.SortOrder;
    issued_date?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type certificationsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    issued_by?: Prisma.SortOrder;
    issued_date?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type CertificationsListRelationFilter = {
    every?: Prisma.certificationsWhereInput;
    some?: Prisma.certificationsWhereInput;
    none?: Prisma.certificationsWhereInput;
};
export type certificationsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type certificationsCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.certificationsCreateWithoutUsersInput, Prisma.certificationsUncheckedCreateWithoutUsersInput> | Prisma.certificationsCreateWithoutUsersInput[] | Prisma.certificationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.certificationsCreateOrConnectWithoutUsersInput | Prisma.certificationsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.certificationsCreateManyUsersInputEnvelope;
    connect?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
};
export type certificationsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.certificationsCreateWithoutUsersInput, Prisma.certificationsUncheckedCreateWithoutUsersInput> | Prisma.certificationsCreateWithoutUsersInput[] | Prisma.certificationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.certificationsCreateOrConnectWithoutUsersInput | Prisma.certificationsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.certificationsCreateManyUsersInputEnvelope;
    connect?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
};
export type certificationsUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.certificationsCreateWithoutUsersInput, Prisma.certificationsUncheckedCreateWithoutUsersInput> | Prisma.certificationsCreateWithoutUsersInput[] | Prisma.certificationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.certificationsCreateOrConnectWithoutUsersInput | Prisma.certificationsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.certificationsUpsertWithWhereUniqueWithoutUsersInput | Prisma.certificationsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.certificationsCreateManyUsersInputEnvelope;
    set?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
    disconnect?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
    delete?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
    connect?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
    update?: Prisma.certificationsUpdateWithWhereUniqueWithoutUsersInput | Prisma.certificationsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.certificationsUpdateManyWithWhereWithoutUsersInput | Prisma.certificationsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.certificationsScalarWhereInput | Prisma.certificationsScalarWhereInput[];
};
export type certificationsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.certificationsCreateWithoutUsersInput, Prisma.certificationsUncheckedCreateWithoutUsersInput> | Prisma.certificationsCreateWithoutUsersInput[] | Prisma.certificationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.certificationsCreateOrConnectWithoutUsersInput | Prisma.certificationsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.certificationsUpsertWithWhereUniqueWithoutUsersInput | Prisma.certificationsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.certificationsCreateManyUsersInputEnvelope;
    set?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
    disconnect?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
    delete?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
    connect?: Prisma.certificationsWhereUniqueInput | Prisma.certificationsWhereUniqueInput[];
    update?: Prisma.certificationsUpdateWithWhereUniqueWithoutUsersInput | Prisma.certificationsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.certificationsUpdateManyWithWhereWithoutUsersInput | Prisma.certificationsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.certificationsScalarWhereInput | Prisma.certificationsScalarWhereInput[];
};
export type certificationsCreateWithoutUsersInput = {
    id?: string;
    title: string;
    image_url: string;
    issued_by?: string | null;
    issued_date?: Date | string | null;
    created_at?: Date | string;
};
export type certificationsUncheckedCreateWithoutUsersInput = {
    id?: string;
    title: string;
    image_url: string;
    issued_by?: string | null;
    issued_date?: Date | string | null;
    created_at?: Date | string;
};
export type certificationsCreateOrConnectWithoutUsersInput = {
    where: Prisma.certificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.certificationsCreateWithoutUsersInput, Prisma.certificationsUncheckedCreateWithoutUsersInput>;
};
export type certificationsCreateManyUsersInputEnvelope = {
    data: Prisma.certificationsCreateManyUsersInput | Prisma.certificationsCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type certificationsUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.certificationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.certificationsUpdateWithoutUsersInput, Prisma.certificationsUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.certificationsCreateWithoutUsersInput, Prisma.certificationsUncheckedCreateWithoutUsersInput>;
};
export type certificationsUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.certificationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.certificationsUpdateWithoutUsersInput, Prisma.certificationsUncheckedUpdateWithoutUsersInput>;
};
export type certificationsUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.certificationsScalarWhereInput;
    data: Prisma.XOR<Prisma.certificationsUpdateManyMutationInput, Prisma.certificationsUncheckedUpdateManyWithoutUsersInput>;
};
export type certificationsScalarWhereInput = {
    AND?: Prisma.certificationsScalarWhereInput | Prisma.certificationsScalarWhereInput[];
    OR?: Prisma.certificationsScalarWhereInput[];
    NOT?: Prisma.certificationsScalarWhereInput | Prisma.certificationsScalarWhereInput[];
    id?: Prisma.UuidFilter<"certifications"> | string;
    user_id?: Prisma.UuidFilter<"certifications"> | string;
    title?: Prisma.StringFilter<"certifications"> | string;
    image_url?: Prisma.StringFilter<"certifications"> | string;
    issued_by?: Prisma.StringNullableFilter<"certifications"> | string | null;
    issued_date?: Prisma.DateTimeNullableFilter<"certifications"> | Date | string | null;
    created_at?: Prisma.DateTimeFilter<"certifications"> | Date | string;
};
export type certificationsCreateManyUsersInput = {
    id?: string;
    title: string;
    image_url: string;
    issued_by?: string | null;
    issued_date?: Date | string | null;
    created_at?: Date | string;
};
export type certificationsUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    issued_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issued_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type certificationsUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    issued_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issued_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type certificationsUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    image_url?: Prisma.StringFieldUpdateOperationsInput | string;
    issued_by?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issued_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type certificationsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    title?: boolean;
    image_url?: boolean;
    issued_by?: boolean;
    issued_date?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["certifications"]>;
export type certificationsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    title?: boolean;
    image_url?: boolean;
    issued_by?: boolean;
    issued_date?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["certifications"]>;
export type certificationsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    title?: boolean;
    image_url?: boolean;
    issued_by?: boolean;
    issued_date?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["certifications"]>;
export type certificationsSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    title?: boolean;
    image_url?: boolean;
    issued_by?: boolean;
    issued_date?: boolean;
    created_at?: boolean;
};
export type certificationsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "title" | "image_url" | "issued_by" | "issued_date" | "created_at", ExtArgs["result"]["certifications"]>;
export type certificationsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type certificationsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type certificationsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $certificationsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "certifications";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: string;
        title: string;
        image_url: string;
        issued_by: string | null;
        issued_date: Date | null;
        created_at: Date;
    }, ExtArgs["result"]["certifications"]>;
    composites: {};
};
export type certificationsGetPayload<S extends boolean | null | undefined | certificationsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$certificationsPayload, S>;
export type certificationsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<certificationsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CertificationsCountAggregateInputType | true;
};
export interface certificationsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['certifications'];
        meta: {
            name: 'certifications';
        };
    };
    findUnique<T extends certificationsFindUniqueArgs>(args: Prisma.SelectSubset<T, certificationsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__certificationsClient<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends certificationsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, certificationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__certificationsClient<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends certificationsFindFirstArgs>(args?: Prisma.SelectSubset<T, certificationsFindFirstArgs<ExtArgs>>): Prisma.Prisma__certificationsClient<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends certificationsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, certificationsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__certificationsClient<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends certificationsFindManyArgs>(args?: Prisma.SelectSubset<T, certificationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends certificationsCreateArgs>(args: Prisma.SelectSubset<T, certificationsCreateArgs<ExtArgs>>): Prisma.Prisma__certificationsClient<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends certificationsCreateManyArgs>(args?: Prisma.SelectSubset<T, certificationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends certificationsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, certificationsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends certificationsDeleteArgs>(args: Prisma.SelectSubset<T, certificationsDeleteArgs<ExtArgs>>): Prisma.Prisma__certificationsClient<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends certificationsUpdateArgs>(args: Prisma.SelectSubset<T, certificationsUpdateArgs<ExtArgs>>): Prisma.Prisma__certificationsClient<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends certificationsDeleteManyArgs>(args?: Prisma.SelectSubset<T, certificationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends certificationsUpdateManyArgs>(args: Prisma.SelectSubset<T, certificationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends certificationsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, certificationsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends certificationsUpsertArgs>(args: Prisma.SelectSubset<T, certificationsUpsertArgs<ExtArgs>>): Prisma.Prisma__certificationsClient<runtime.Types.Result.GetResult<Prisma.$certificationsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends certificationsCountArgs>(args?: Prisma.Subset<T, certificationsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CertificationsCountAggregateOutputType> : number>;
    aggregate<T extends CertificationsAggregateArgs>(args: Prisma.Subset<T, CertificationsAggregateArgs>): Prisma.PrismaPromise<GetCertificationsAggregateType<T>>;
    groupBy<T extends certificationsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: certificationsGroupByArgs['orderBy'];
    } : {
        orderBy?: certificationsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, certificationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCertificationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: certificationsFieldRefs;
}
export interface Prisma__certificationsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface certificationsFieldRefs {
    readonly id: Prisma.FieldRef<"certifications", 'String'>;
    readonly user_id: Prisma.FieldRef<"certifications", 'String'>;
    readonly title: Prisma.FieldRef<"certifications", 'String'>;
    readonly image_url: Prisma.FieldRef<"certifications", 'String'>;
    readonly issued_by: Prisma.FieldRef<"certifications", 'String'>;
    readonly issued_date: Prisma.FieldRef<"certifications", 'DateTime'>;
    readonly created_at: Prisma.FieldRef<"certifications", 'DateTime'>;
}
export type certificationsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    where: Prisma.certificationsWhereUniqueInput;
};
export type certificationsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    where: Prisma.certificationsWhereUniqueInput;
};
export type certificationsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    where?: Prisma.certificationsWhereInput;
    orderBy?: Prisma.certificationsOrderByWithRelationInput | Prisma.certificationsOrderByWithRelationInput[];
    cursor?: Prisma.certificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CertificationsScalarFieldEnum | Prisma.CertificationsScalarFieldEnum[];
};
export type certificationsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    where?: Prisma.certificationsWhereInput;
    orderBy?: Prisma.certificationsOrderByWithRelationInput | Prisma.certificationsOrderByWithRelationInput[];
    cursor?: Prisma.certificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CertificationsScalarFieldEnum | Prisma.CertificationsScalarFieldEnum[];
};
export type certificationsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    where?: Prisma.certificationsWhereInput;
    orderBy?: Prisma.certificationsOrderByWithRelationInput | Prisma.certificationsOrderByWithRelationInput[];
    cursor?: Prisma.certificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CertificationsScalarFieldEnum | Prisma.CertificationsScalarFieldEnum[];
};
export type certificationsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.certificationsCreateInput, Prisma.certificationsUncheckedCreateInput>;
};
export type certificationsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.certificationsCreateManyInput | Prisma.certificationsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type certificationsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    data: Prisma.certificationsCreateManyInput | Prisma.certificationsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.certificationsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type certificationsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.certificationsUpdateInput, Prisma.certificationsUncheckedUpdateInput>;
    where: Prisma.certificationsWhereUniqueInput;
};
export type certificationsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.certificationsUpdateManyMutationInput, Prisma.certificationsUncheckedUpdateManyInput>;
    where?: Prisma.certificationsWhereInput;
    limit?: number;
};
export type certificationsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.certificationsUpdateManyMutationInput, Prisma.certificationsUncheckedUpdateManyInput>;
    where?: Prisma.certificationsWhereInput;
    limit?: number;
    include?: Prisma.certificationsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type certificationsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    where: Prisma.certificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.certificationsCreateInput, Prisma.certificationsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.certificationsUpdateInput, Prisma.certificationsUncheckedUpdateInput>;
};
export type certificationsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
    where: Prisma.certificationsWhereUniqueInput;
};
export type certificationsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.certificationsWhereInput;
    limit?: number;
};
export type certificationsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.certificationsSelect<ExtArgs> | null;
    omit?: Prisma.certificationsOmit<ExtArgs> | null;
    include?: Prisma.certificationsInclude<ExtArgs> | null;
};
