import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type notificationsModel = runtime.Types.Result.DefaultSelection<Prisma.$notificationsPayload>;
export type AggregateNotifications = {
    _count: NotificationsCountAggregateOutputType | null;
    _min: NotificationsMinAggregateOutputType | null;
    _max: NotificationsMaxAggregateOutputType | null;
};
export type NotificationsMinAggregateOutputType = {
    id: string | null;
    recipient_id: string | null;
    actor_id: string | null;
    type: $Enums.notification_type | null;
    entity_type: $Enums.notification_entity_type | null;
    entity_id: string | null;
    is_read: boolean | null;
    created_at: Date | null;
};
export type NotificationsMaxAggregateOutputType = {
    id: string | null;
    recipient_id: string | null;
    actor_id: string | null;
    type: $Enums.notification_type | null;
    entity_type: $Enums.notification_entity_type | null;
    entity_id: string | null;
    is_read: boolean | null;
    created_at: Date | null;
};
export type NotificationsCountAggregateOutputType = {
    id: number;
    recipient_id: number;
    actor_id: number;
    type: number;
    entity_type: number;
    entity_id: number;
    is_read: number;
    created_at: number;
    _all: number;
};
export type NotificationsMinAggregateInputType = {
    id?: true;
    recipient_id?: true;
    actor_id?: true;
    type?: true;
    entity_type?: true;
    entity_id?: true;
    is_read?: true;
    created_at?: true;
};
export type NotificationsMaxAggregateInputType = {
    id?: true;
    recipient_id?: true;
    actor_id?: true;
    type?: true;
    entity_type?: true;
    entity_id?: true;
    is_read?: true;
    created_at?: true;
};
export type NotificationsCountAggregateInputType = {
    id?: true;
    recipient_id?: true;
    actor_id?: true;
    type?: true;
    entity_type?: true;
    entity_id?: true;
    is_read?: true;
    created_at?: true;
    _all?: true;
};
export type NotificationsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithRelationInput | Prisma.notificationsOrderByWithRelationInput[];
    cursor?: Prisma.notificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | NotificationsCountAggregateInputType;
    _min?: NotificationsMinAggregateInputType;
    _max?: NotificationsMaxAggregateInputType;
};
export type GetNotificationsAggregateType<T extends NotificationsAggregateArgs> = {
    [P in keyof T & keyof AggregateNotifications]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateNotifications[P]> : Prisma.GetScalarType<T[P], AggregateNotifications[P]>;
};
export type notificationsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithAggregationInput | Prisma.notificationsOrderByWithAggregationInput[];
    by: Prisma.NotificationsScalarFieldEnum[] | Prisma.NotificationsScalarFieldEnum;
    having?: Prisma.notificationsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: NotificationsCountAggregateInputType | true;
    _min?: NotificationsMinAggregateInputType;
    _max?: NotificationsMaxAggregateInputType;
};
export type NotificationsGroupByOutputType = {
    id: string;
    recipient_id: string;
    actor_id: string | null;
    type: $Enums.notification_type;
    entity_type: $Enums.notification_entity_type | null;
    entity_id: string | null;
    is_read: boolean;
    created_at: Date;
    _count: NotificationsCountAggregateOutputType | null;
    _min: NotificationsMinAggregateOutputType | null;
    _max: NotificationsMaxAggregateOutputType | null;
};
export type GetNotificationsGroupByPayload<T extends notificationsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<NotificationsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof NotificationsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], NotificationsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], NotificationsGroupByOutputType[P]>;
}>>;
export type notificationsWhereInput = {
    AND?: Prisma.notificationsWhereInput | Prisma.notificationsWhereInput[];
    OR?: Prisma.notificationsWhereInput[];
    NOT?: Prisma.notificationsWhereInput | Prisma.notificationsWhereInput[];
    id?: Prisma.UuidFilter<"notifications"> | string;
    recipient_id?: Prisma.UuidFilter<"notifications"> | string;
    actor_id?: Prisma.UuidNullableFilter<"notifications"> | string | null;
    type?: Prisma.Enumnotification_typeFilter<"notifications"> | $Enums.notification_type;
    entity_type?: Prisma.Enumnotification_entity_typeNullableFilter<"notifications"> | $Enums.notification_entity_type | null;
    entity_id?: Prisma.UuidNullableFilter<"notifications"> | string | null;
    is_read?: Prisma.BoolFilter<"notifications"> | boolean;
    created_at?: Prisma.DateTimeFilter<"notifications"> | Date | string;
    users_notifications_actor_idTousers?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.usersWhereInput> | null;
    users_notifications_recipient_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type notificationsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    recipient_id?: Prisma.SortOrder;
    actor_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrderInput | Prisma.SortOrder;
    entity_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    users_notifications_actor_idTousers?: Prisma.usersOrderByWithRelationInput;
    users_notifications_recipient_idTousers?: Prisma.usersOrderByWithRelationInput;
};
export type notificationsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.notificationsWhereInput | Prisma.notificationsWhereInput[];
    OR?: Prisma.notificationsWhereInput[];
    NOT?: Prisma.notificationsWhereInput | Prisma.notificationsWhereInput[];
    recipient_id?: Prisma.UuidFilter<"notifications"> | string;
    actor_id?: Prisma.UuidNullableFilter<"notifications"> | string | null;
    type?: Prisma.Enumnotification_typeFilter<"notifications"> | $Enums.notification_type;
    entity_type?: Prisma.Enumnotification_entity_typeNullableFilter<"notifications"> | $Enums.notification_entity_type | null;
    entity_id?: Prisma.UuidNullableFilter<"notifications"> | string | null;
    is_read?: Prisma.BoolFilter<"notifications"> | boolean;
    created_at?: Prisma.DateTimeFilter<"notifications"> | Date | string;
    users_notifications_actor_idTousers?: Prisma.XOR<Prisma.UsersNullableScalarRelationFilter, Prisma.usersWhereInput> | null;
    users_notifications_recipient_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "id">;
export type notificationsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    recipient_id?: Prisma.SortOrder;
    actor_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    type?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrderInput | Prisma.SortOrder;
    entity_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.notificationsCountOrderByAggregateInput;
    _max?: Prisma.notificationsMaxOrderByAggregateInput;
    _min?: Prisma.notificationsMinOrderByAggregateInput;
};
export type notificationsScalarWhereWithAggregatesInput = {
    AND?: Prisma.notificationsScalarWhereWithAggregatesInput | Prisma.notificationsScalarWhereWithAggregatesInput[];
    OR?: Prisma.notificationsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.notificationsScalarWhereWithAggregatesInput | Prisma.notificationsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"notifications"> | string;
    recipient_id?: Prisma.UuidWithAggregatesFilter<"notifications"> | string;
    actor_id?: Prisma.UuidNullableWithAggregatesFilter<"notifications"> | string | null;
    type?: Prisma.Enumnotification_typeWithAggregatesFilter<"notifications"> | $Enums.notification_type;
    entity_type?: Prisma.Enumnotification_entity_typeNullableWithAggregatesFilter<"notifications"> | $Enums.notification_entity_type | null;
    entity_id?: Prisma.UuidNullableWithAggregatesFilter<"notifications"> | string | null;
    is_read?: Prisma.BoolWithAggregatesFilter<"notifications"> | boolean;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"notifications"> | Date | string;
};
export type notificationsCreateInput = {
    id?: string;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
    users_notifications_actor_idTousers?: Prisma.usersCreateNestedOneWithoutNotifications_notifications_actor_idTousersInput;
    users_notifications_recipient_idTousers: Prisma.usersCreateNestedOneWithoutNotifications_notifications_recipient_idTousersInput;
};
export type notificationsUncheckedCreateInput = {
    id?: string;
    recipient_id: string;
    actor_id?: string | null;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
};
export type notificationsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_notifications_actor_idTousers?: Prisma.usersUpdateOneWithoutNotifications_notifications_actor_idTousersNestedInput;
    users_notifications_recipient_idTousers?: Prisma.usersUpdateOneRequiredWithoutNotifications_notifications_recipient_idTousersNestedInput;
};
export type notificationsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recipient_id?: Prisma.StringFieldUpdateOperationsInput | string;
    actor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type notificationsCreateManyInput = {
    id?: string;
    recipient_id: string;
    actor_id?: string | null;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
};
export type notificationsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type notificationsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recipient_id?: Prisma.StringFieldUpdateOperationsInput | string;
    actor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type notificationsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    recipient_id?: Prisma.SortOrder;
    actor_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrder;
    entity_id?: Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type notificationsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    recipient_id?: Prisma.SortOrder;
    actor_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrder;
    entity_id?: Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type notificationsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    recipient_id?: Prisma.SortOrder;
    actor_id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    entity_type?: Prisma.SortOrder;
    entity_id?: Prisma.SortOrder;
    is_read?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type NotificationsListRelationFilter = {
    every?: Prisma.notificationsWhereInput;
    some?: Prisma.notificationsWhereInput;
    none?: Prisma.notificationsWhereInput;
};
export type notificationsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type Enumnotification_typeFieldUpdateOperationsInput = {
    set?: $Enums.notification_type;
};
export type NullableEnumnotification_entity_typeFieldUpdateOperationsInput = {
    set?: $Enums.notification_entity_type | null;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type notificationsCreateNestedManyWithoutUsers_notifications_actor_idTousersInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput> | Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput[] | Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput[];
    createMany?: Prisma.notificationsCreateManyUsers_notifications_actor_idTousersInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsCreateNestedManyWithoutUsers_notifications_recipient_idTousersInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput> | Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput[] | Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput[];
    createMany?: Prisma.notificationsCreateManyUsers_notifications_recipient_idTousersInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUncheckedCreateNestedManyWithoutUsers_notifications_actor_idTousersInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput> | Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput[] | Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput[];
    createMany?: Prisma.notificationsCreateManyUsers_notifications_actor_idTousersInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUncheckedCreateNestedManyWithoutUsers_notifications_recipient_idTousersInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput> | Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput[] | Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput[];
    createMany?: Prisma.notificationsCreateManyUsers_notifications_recipient_idTousersInputEnvelope;
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
};
export type notificationsUpdateManyWithoutUsers_notifications_actor_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput> | Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput[] | Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsUpsertWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput[];
    createMany?: Prisma.notificationsCreateManyUsers_notifications_actor_idTousersInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsUpdateWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsUpdateManyWithWhereWithoutUsers_notifications_actor_idTousersInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUpdateManyWithoutUsers_notifications_recipient_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput> | Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput[] | Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsUpsertWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput[];
    createMany?: Prisma.notificationsCreateManyUsers_notifications_recipient_idTousersInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsUpdateWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsUpdateManyWithWhereWithoutUsers_notifications_recipient_idTousersInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUncheckedUpdateManyWithoutUsers_notifications_actor_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput> | Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput[] | Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsUpsertWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput[];
    createMany?: Prisma.notificationsCreateManyUsers_notifications_actor_idTousersInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsUpdateWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutUsers_notifications_actor_idTousersInput | Prisma.notificationsUpdateManyWithWhereWithoutUsers_notifications_actor_idTousersInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsUncheckedUpdateManyWithoutUsers_notifications_recipient_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput> | Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput[] | Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput[];
    connectOrCreate?: Prisma.notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput[];
    upsert?: Prisma.notificationsUpsertWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsUpsertWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput[];
    createMany?: Prisma.notificationsCreateManyUsers_notifications_recipient_idTousersInputEnvelope;
    set?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    disconnect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    delete?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    connect?: Prisma.notificationsWhereUniqueInput | Prisma.notificationsWhereUniqueInput[];
    update?: Prisma.notificationsUpdateWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsUpdateWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput[];
    updateMany?: Prisma.notificationsUpdateManyWithWhereWithoutUsers_notifications_recipient_idTousersInput | Prisma.notificationsUpdateManyWithWhereWithoutUsers_notifications_recipient_idTousersInput[];
    deleteMany?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
};
export type notificationsCreateWithoutUsers_notifications_actor_idTousersInput = {
    id?: string;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
    users_notifications_recipient_idTousers: Prisma.usersCreateNestedOneWithoutNotifications_notifications_recipient_idTousersInput;
};
export type notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput = {
    id?: string;
    recipient_id: string;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
};
export type notificationsCreateOrConnectWithoutUsers_notifications_actor_idTousersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput>;
};
export type notificationsCreateManyUsers_notifications_actor_idTousersInputEnvelope = {
    data: Prisma.notificationsCreateManyUsers_notifications_actor_idTousersInput | Prisma.notificationsCreateManyUsers_notifications_actor_idTousersInput[];
    skipDuplicates?: boolean;
};
export type notificationsCreateWithoutUsers_notifications_recipient_idTousersInput = {
    id?: string;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
    users_notifications_actor_idTousers?: Prisma.usersCreateNestedOneWithoutNotifications_notifications_actor_idTousersInput;
};
export type notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput = {
    id?: string;
    actor_id?: string | null;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
};
export type notificationsCreateOrConnectWithoutUsers_notifications_recipient_idTousersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput>;
};
export type notificationsCreateManyUsers_notifications_recipient_idTousersInputEnvelope = {
    data: Prisma.notificationsCreateManyUsers_notifications_recipient_idTousersInput | Prisma.notificationsCreateManyUsers_notifications_recipient_idTousersInput[];
    skipDuplicates?: boolean;
};
export type notificationsUpsertWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.notificationsUpdateWithoutUsers_notifications_actor_idTousersInput, Prisma.notificationsUncheckedUpdateWithoutUsers_notifications_actor_idTousersInput>;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_actor_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_actor_idTousersInput>;
};
export type notificationsUpdateWithWhereUniqueWithoutUsers_notifications_actor_idTousersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.notificationsUpdateWithoutUsers_notifications_actor_idTousersInput, Prisma.notificationsUncheckedUpdateWithoutUsers_notifications_actor_idTousersInput>;
};
export type notificationsUpdateManyWithWhereWithoutUsers_notifications_actor_idTousersInput = {
    where: Prisma.notificationsScalarWhereInput;
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyWithoutUsers_notifications_actor_idTousersInput>;
};
export type notificationsScalarWhereInput = {
    AND?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
    OR?: Prisma.notificationsScalarWhereInput[];
    NOT?: Prisma.notificationsScalarWhereInput | Prisma.notificationsScalarWhereInput[];
    id?: Prisma.UuidFilter<"notifications"> | string;
    recipient_id?: Prisma.UuidFilter<"notifications"> | string;
    actor_id?: Prisma.UuidNullableFilter<"notifications"> | string | null;
    type?: Prisma.Enumnotification_typeFilter<"notifications"> | $Enums.notification_type;
    entity_type?: Prisma.Enumnotification_entity_typeNullableFilter<"notifications"> | $Enums.notification_entity_type | null;
    entity_id?: Prisma.UuidNullableFilter<"notifications"> | string | null;
    is_read?: Prisma.BoolFilter<"notifications"> | boolean;
    created_at?: Prisma.DateTimeFilter<"notifications"> | Date | string;
};
export type notificationsUpsertWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.notificationsUpdateWithoutUsers_notifications_recipient_idTousersInput, Prisma.notificationsUncheckedUpdateWithoutUsers_notifications_recipient_idTousersInput>;
    create: Prisma.XOR<Prisma.notificationsCreateWithoutUsers_notifications_recipient_idTousersInput, Prisma.notificationsUncheckedCreateWithoutUsers_notifications_recipient_idTousersInput>;
};
export type notificationsUpdateWithWhereUniqueWithoutUsers_notifications_recipient_idTousersInput = {
    where: Prisma.notificationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.notificationsUpdateWithoutUsers_notifications_recipient_idTousersInput, Prisma.notificationsUncheckedUpdateWithoutUsers_notifications_recipient_idTousersInput>;
};
export type notificationsUpdateManyWithWhereWithoutUsers_notifications_recipient_idTousersInput = {
    where: Prisma.notificationsScalarWhereInput;
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyWithoutUsers_notifications_recipient_idTousersInput>;
};
export type notificationsCreateManyUsers_notifications_actor_idTousersInput = {
    id?: string;
    recipient_id: string;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
};
export type notificationsCreateManyUsers_notifications_recipient_idTousersInput = {
    id?: string;
    actor_id?: string | null;
    type: $Enums.notification_type;
    entity_type?: $Enums.notification_entity_type | null;
    entity_id?: string | null;
    is_read?: boolean;
    created_at?: Date | string;
};
export type notificationsUpdateWithoutUsers_notifications_actor_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_notifications_recipient_idTousers?: Prisma.usersUpdateOneRequiredWithoutNotifications_notifications_recipient_idTousersNestedInput;
};
export type notificationsUncheckedUpdateWithoutUsers_notifications_actor_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recipient_id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type notificationsUncheckedUpdateManyWithoutUsers_notifications_actor_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    recipient_id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type notificationsUpdateWithoutUsers_notifications_recipient_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_notifications_actor_idTousers?: Prisma.usersUpdateOneWithoutNotifications_notifications_actor_idTousersNestedInput;
};
export type notificationsUncheckedUpdateWithoutUsers_notifications_recipient_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type notificationsUncheckedUpdateManyWithoutUsers_notifications_recipient_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actor_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    type?: Prisma.Enumnotification_typeFieldUpdateOperationsInput | $Enums.notification_type;
    entity_type?: Prisma.NullableEnumnotification_entity_typeFieldUpdateOperationsInput | $Enums.notification_entity_type | null;
    entity_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    is_read?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type notificationsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    recipient_id?: boolean;
    actor_id?: boolean;
    type?: boolean;
    entity_type?: boolean;
    entity_id?: boolean;
    is_read?: boolean;
    created_at?: boolean;
    users_notifications_actor_idTousers?: boolean | Prisma.notifications$users_notifications_actor_idTousersArgs<ExtArgs>;
    users_notifications_recipient_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["notifications"]>;
export type notificationsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    recipient_id?: boolean;
    actor_id?: boolean;
    type?: boolean;
    entity_type?: boolean;
    entity_id?: boolean;
    is_read?: boolean;
    created_at?: boolean;
    users_notifications_actor_idTousers?: boolean | Prisma.notifications$users_notifications_actor_idTousersArgs<ExtArgs>;
    users_notifications_recipient_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["notifications"]>;
export type notificationsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    recipient_id?: boolean;
    actor_id?: boolean;
    type?: boolean;
    entity_type?: boolean;
    entity_id?: boolean;
    is_read?: boolean;
    created_at?: boolean;
    users_notifications_actor_idTousers?: boolean | Prisma.notifications$users_notifications_actor_idTousersArgs<ExtArgs>;
    users_notifications_recipient_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["notifications"]>;
export type notificationsSelectScalar = {
    id?: boolean;
    recipient_id?: boolean;
    actor_id?: boolean;
    type?: boolean;
    entity_type?: boolean;
    entity_id?: boolean;
    is_read?: boolean;
    created_at?: boolean;
};
export type notificationsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "recipient_id" | "actor_id" | "type" | "entity_type" | "entity_id" | "is_read" | "created_at", ExtArgs["result"]["notifications"]>;
export type notificationsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_notifications_actor_idTousers?: boolean | Prisma.notifications$users_notifications_actor_idTousersArgs<ExtArgs>;
    users_notifications_recipient_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type notificationsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_notifications_actor_idTousers?: boolean | Prisma.notifications$users_notifications_actor_idTousersArgs<ExtArgs>;
    users_notifications_recipient_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type notificationsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_notifications_actor_idTousers?: boolean | Prisma.notifications$users_notifications_actor_idTousersArgs<ExtArgs>;
    users_notifications_recipient_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $notificationsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "notifications";
    objects: {
        users_notifications_actor_idTousers: Prisma.$usersPayload<ExtArgs> | null;
        users_notifications_recipient_idTousers: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        recipient_id: string;
        actor_id: string | null;
        type: $Enums.notification_type;
        entity_type: $Enums.notification_entity_type | null;
        entity_id: string | null;
        is_read: boolean;
        created_at: Date;
    }, ExtArgs["result"]["notifications"]>;
    composites: {};
};
export type notificationsGetPayload<S extends boolean | null | undefined | notificationsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$notificationsPayload, S>;
export type notificationsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<notificationsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: NotificationsCountAggregateInputType | true;
};
export interface notificationsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['notifications'];
        meta: {
            name: 'notifications';
        };
    };
    findUnique<T extends notificationsFindUniqueArgs>(args: Prisma.SelectSubset<T, notificationsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends notificationsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, notificationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends notificationsFindFirstArgs>(args?: Prisma.SelectSubset<T, notificationsFindFirstArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends notificationsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, notificationsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends notificationsFindManyArgs>(args?: Prisma.SelectSubset<T, notificationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends notificationsCreateArgs>(args: Prisma.SelectSubset<T, notificationsCreateArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends notificationsCreateManyArgs>(args?: Prisma.SelectSubset<T, notificationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends notificationsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, notificationsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends notificationsDeleteArgs>(args: Prisma.SelectSubset<T, notificationsDeleteArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends notificationsUpdateArgs>(args: Prisma.SelectSubset<T, notificationsUpdateArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends notificationsDeleteManyArgs>(args?: Prisma.SelectSubset<T, notificationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends notificationsUpdateManyArgs>(args: Prisma.SelectSubset<T, notificationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends notificationsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, notificationsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends notificationsUpsertArgs>(args: Prisma.SelectSubset<T, notificationsUpsertArgs<ExtArgs>>): Prisma.Prisma__notificationsClient<runtime.Types.Result.GetResult<Prisma.$notificationsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends notificationsCountArgs>(args?: Prisma.Subset<T, notificationsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], NotificationsCountAggregateOutputType> : number>;
    aggregate<T extends NotificationsAggregateArgs>(args: Prisma.Subset<T, NotificationsAggregateArgs>): Prisma.PrismaPromise<GetNotificationsAggregateType<T>>;
    groupBy<T extends notificationsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: notificationsGroupByArgs['orderBy'];
    } : {
        orderBy?: notificationsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, notificationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNotificationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: notificationsFieldRefs;
}
export interface Prisma__notificationsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users_notifications_actor_idTousers<T extends Prisma.notifications$users_notifications_actor_idTousersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.notifications$users_notifications_actor_idTousersArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    users_notifications_recipient_idTousers<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface notificationsFieldRefs {
    readonly id: Prisma.FieldRef<"notifications", 'String'>;
    readonly recipient_id: Prisma.FieldRef<"notifications", 'String'>;
    readonly actor_id: Prisma.FieldRef<"notifications", 'String'>;
    readonly type: Prisma.FieldRef<"notifications", 'notification_type'>;
    readonly entity_type: Prisma.FieldRef<"notifications", 'notification_entity_type'>;
    readonly entity_id: Prisma.FieldRef<"notifications", 'String'>;
    readonly is_read: Prisma.FieldRef<"notifications", 'Boolean'>;
    readonly created_at: Prisma.FieldRef<"notifications", 'DateTime'>;
}
export type notificationsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where: Prisma.notificationsWhereUniqueInput;
};
export type notificationsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where: Prisma.notificationsWhereUniqueInput;
};
export type notificationsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithRelationInput | Prisma.notificationsOrderByWithRelationInput[];
    cursor?: Prisma.notificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationsScalarFieldEnum | Prisma.NotificationsScalarFieldEnum[];
};
export type notificationsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithRelationInput | Prisma.notificationsOrderByWithRelationInput[];
    cursor?: Prisma.notificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationsScalarFieldEnum | Prisma.NotificationsScalarFieldEnum[];
};
export type notificationsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where?: Prisma.notificationsWhereInput;
    orderBy?: Prisma.notificationsOrderByWithRelationInput | Prisma.notificationsOrderByWithRelationInput[];
    cursor?: Prisma.notificationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationsScalarFieldEnum | Prisma.NotificationsScalarFieldEnum[];
};
export type notificationsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.notificationsCreateInput, Prisma.notificationsUncheckedCreateInput>;
};
export type notificationsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.notificationsCreateManyInput | Prisma.notificationsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type notificationsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    data: Prisma.notificationsCreateManyInput | Prisma.notificationsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.notificationsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type notificationsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.notificationsUpdateInput, Prisma.notificationsUncheckedUpdateInput>;
    where: Prisma.notificationsWhereUniqueInput;
};
export type notificationsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyInput>;
    where?: Prisma.notificationsWhereInput;
    limit?: number;
};
export type notificationsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.notificationsUpdateManyMutationInput, Prisma.notificationsUncheckedUpdateManyInput>;
    where?: Prisma.notificationsWhereInput;
    limit?: number;
    include?: Prisma.notificationsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type notificationsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where: Prisma.notificationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.notificationsCreateInput, Prisma.notificationsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.notificationsUpdateInput, Prisma.notificationsUncheckedUpdateInput>;
};
export type notificationsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
    where: Prisma.notificationsWhereUniqueInput;
};
export type notificationsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.notificationsWhereInput;
    limit?: number;
};
export type notifications$users_notifications_actor_idTousersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where?: Prisma.usersWhereInput;
};
export type notificationsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.notificationsSelect<ExtArgs> | null;
    omit?: Prisma.notificationsOmit<ExtArgs> | null;
    include?: Prisma.notificationsInclude<ExtArgs> | null;
};
