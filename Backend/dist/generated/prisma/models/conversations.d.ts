import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type conversationsModel = runtime.Types.Result.DefaultSelection<Prisma.$conversationsPayload>;
export type AggregateConversations = {
    _count: ConversationsCountAggregateOutputType | null;
    _min: ConversationsMinAggregateOutputType | null;
    _max: ConversationsMaxAggregateOutputType | null;
};
export type ConversationsMinAggregateOutputType = {
    id: string | null;
    user_a_id: string | null;
    user_b_id: string | null;
    last_message_at: Date | null;
    created_at: Date | null;
};
export type ConversationsMaxAggregateOutputType = {
    id: string | null;
    user_a_id: string | null;
    user_b_id: string | null;
    last_message_at: Date | null;
    created_at: Date | null;
};
export type ConversationsCountAggregateOutputType = {
    id: number;
    user_a_id: number;
    user_b_id: number;
    last_message_at: number;
    created_at: number;
    _all: number;
};
export type ConversationsMinAggregateInputType = {
    id?: true;
    user_a_id?: true;
    user_b_id?: true;
    last_message_at?: true;
    created_at?: true;
};
export type ConversationsMaxAggregateInputType = {
    id?: true;
    user_a_id?: true;
    user_b_id?: true;
    last_message_at?: true;
    created_at?: true;
};
export type ConversationsCountAggregateInputType = {
    id?: true;
    user_a_id?: true;
    user_b_id?: true;
    last_message_at?: true;
    created_at?: true;
    _all?: true;
};
export type ConversationsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conversationsWhereInput;
    orderBy?: Prisma.conversationsOrderByWithRelationInput | Prisma.conversationsOrderByWithRelationInput[];
    cursor?: Prisma.conversationsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ConversationsCountAggregateInputType;
    _min?: ConversationsMinAggregateInputType;
    _max?: ConversationsMaxAggregateInputType;
};
export type GetConversationsAggregateType<T extends ConversationsAggregateArgs> = {
    [P in keyof T & keyof AggregateConversations]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateConversations[P]> : Prisma.GetScalarType<T[P], AggregateConversations[P]>;
};
export type conversationsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conversationsWhereInput;
    orderBy?: Prisma.conversationsOrderByWithAggregationInput | Prisma.conversationsOrderByWithAggregationInput[];
    by: Prisma.ConversationsScalarFieldEnum[] | Prisma.ConversationsScalarFieldEnum;
    having?: Prisma.conversationsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ConversationsCountAggregateInputType | true;
    _min?: ConversationsMinAggregateInputType;
    _max?: ConversationsMaxAggregateInputType;
};
export type ConversationsGroupByOutputType = {
    id: string;
    user_a_id: string;
    user_b_id: string;
    last_message_at: Date | null;
    created_at: Date;
    _count: ConversationsCountAggregateOutputType | null;
    _min: ConversationsMinAggregateOutputType | null;
    _max: ConversationsMaxAggregateOutputType | null;
};
export type GetConversationsGroupByPayload<T extends conversationsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ConversationsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ConversationsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ConversationsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ConversationsGroupByOutputType[P]>;
}>>;
export type conversationsWhereInput = {
    AND?: Prisma.conversationsWhereInput | Prisma.conversationsWhereInput[];
    OR?: Prisma.conversationsWhereInput[];
    NOT?: Prisma.conversationsWhereInput | Prisma.conversationsWhereInput[];
    id?: Prisma.UuidFilter<"conversations"> | string;
    user_a_id?: Prisma.UuidFilter<"conversations"> | string;
    user_b_id?: Prisma.UuidFilter<"conversations"> | string;
    last_message_at?: Prisma.DateTimeNullableFilter<"conversations"> | Date | string | null;
    created_at?: Prisma.DateTimeFilter<"conversations"> | Date | string;
    users_conversations_user_a_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    users_conversations_user_b_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    messages?: Prisma.MessagesListRelationFilter;
};
export type conversationsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_a_id?: Prisma.SortOrder;
    user_b_id?: Prisma.SortOrder;
    last_message_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    users_conversations_user_a_idTousers?: Prisma.usersOrderByWithRelationInput;
    users_conversations_user_b_idTousers?: Prisma.usersOrderByWithRelationInput;
    messages?: Prisma.messagesOrderByRelationAggregateInput;
};
export type conversationsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    user_a_id_user_b_id?: Prisma.conversationsUser_a_idUser_b_idCompoundUniqueInput;
    AND?: Prisma.conversationsWhereInput | Prisma.conversationsWhereInput[];
    OR?: Prisma.conversationsWhereInput[];
    NOT?: Prisma.conversationsWhereInput | Prisma.conversationsWhereInput[];
    user_a_id?: Prisma.UuidFilter<"conversations"> | string;
    user_b_id?: Prisma.UuidFilter<"conversations"> | string;
    last_message_at?: Prisma.DateTimeNullableFilter<"conversations"> | Date | string | null;
    created_at?: Prisma.DateTimeFilter<"conversations"> | Date | string;
    users_conversations_user_a_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    users_conversations_user_b_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    messages?: Prisma.MessagesListRelationFilter;
}, "id" | "user_a_id_user_b_id">;
export type conversationsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_a_id?: Prisma.SortOrder;
    user_b_id?: Prisma.SortOrder;
    last_message_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.conversationsCountOrderByAggregateInput;
    _max?: Prisma.conversationsMaxOrderByAggregateInput;
    _min?: Prisma.conversationsMinOrderByAggregateInput;
};
export type conversationsScalarWhereWithAggregatesInput = {
    AND?: Prisma.conversationsScalarWhereWithAggregatesInput | Prisma.conversationsScalarWhereWithAggregatesInput[];
    OR?: Prisma.conversationsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.conversationsScalarWhereWithAggregatesInput | Prisma.conversationsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"conversations"> | string;
    user_a_id?: Prisma.UuidWithAggregatesFilter<"conversations"> | string;
    user_b_id?: Prisma.UuidWithAggregatesFilter<"conversations"> | string;
    last_message_at?: Prisma.DateTimeNullableWithAggregatesFilter<"conversations"> | Date | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"conversations"> | Date | string;
};
export type conversationsCreateInput = {
    id?: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
    users_conversations_user_a_idTousers: Prisma.usersCreateNestedOneWithoutConversations_conversations_user_a_idTousersInput;
    users_conversations_user_b_idTousers: Prisma.usersCreateNestedOneWithoutConversations_conversations_user_b_idTousersInput;
    messages?: Prisma.messagesCreateNestedManyWithoutConversationsInput;
};
export type conversationsUncheckedCreateInput = {
    id?: string;
    user_a_id: string;
    user_b_id: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
    messages?: Prisma.messagesUncheckedCreateNestedManyWithoutConversationsInput;
};
export type conversationsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_conversations_user_a_idTousers?: Prisma.usersUpdateOneRequiredWithoutConversations_conversations_user_a_idTousersNestedInput;
    users_conversations_user_b_idTousers?: Prisma.usersUpdateOneRequiredWithoutConversations_conversations_user_b_idTousersNestedInput;
    messages?: Prisma.messagesUpdateManyWithoutConversationsNestedInput;
};
export type conversationsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_a_id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_b_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.messagesUncheckedUpdateManyWithoutConversationsNestedInput;
};
export type conversationsCreateManyInput = {
    id?: string;
    user_a_id: string;
    user_b_id: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
};
export type conversationsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type conversationsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_a_id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_b_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type conversationsUser_a_idUser_b_idCompoundUniqueInput = {
    user_a_id: string;
    user_b_id: string;
};
export type conversationsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_a_id?: Prisma.SortOrder;
    user_b_id?: Prisma.SortOrder;
    last_message_at?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type conversationsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_a_id?: Prisma.SortOrder;
    user_b_id?: Prisma.SortOrder;
    last_message_at?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type conversationsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_a_id?: Prisma.SortOrder;
    user_b_id?: Prisma.SortOrder;
    last_message_at?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type ConversationsScalarRelationFilter = {
    is?: Prisma.conversationsWhereInput;
    isNot?: Prisma.conversationsWhereInput;
};
export type ConversationsListRelationFilter = {
    every?: Prisma.conversationsWhereInput;
    some?: Prisma.conversationsWhereInput;
    none?: Prisma.conversationsWhereInput;
};
export type conversationsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type conversationsCreateNestedOneWithoutMessagesInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutMessagesInput, Prisma.conversationsUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutMessagesInput;
    connect?: Prisma.conversationsWhereUniqueInput;
};
export type conversationsUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutMessagesInput, Prisma.conversationsUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutMessagesInput;
    upsert?: Prisma.conversationsUpsertWithoutMessagesInput;
    connect?: Prisma.conversationsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.conversationsUpdateToOneWithWhereWithoutMessagesInput, Prisma.conversationsUpdateWithoutMessagesInput>, Prisma.conversationsUncheckedUpdateWithoutMessagesInput>;
};
export type conversationsCreateNestedManyWithoutUsers_conversations_user_a_idTousersInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput> | Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput[] | Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput[];
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput[];
    createMany?: Prisma.conversationsCreateManyUsers_conversations_user_a_idTousersInputEnvelope;
    connect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
};
export type conversationsCreateNestedManyWithoutUsers_conversations_user_b_idTousersInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput> | Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput[] | Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput[];
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput[];
    createMany?: Prisma.conversationsCreateManyUsers_conversations_user_b_idTousersInputEnvelope;
    connect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
};
export type conversationsUncheckedCreateNestedManyWithoutUsers_conversations_user_a_idTousersInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput> | Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput[] | Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput[];
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput[];
    createMany?: Prisma.conversationsCreateManyUsers_conversations_user_a_idTousersInputEnvelope;
    connect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
};
export type conversationsUncheckedCreateNestedManyWithoutUsers_conversations_user_b_idTousersInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput> | Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput[] | Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput[];
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput[];
    createMany?: Prisma.conversationsCreateManyUsers_conversations_user_b_idTousersInputEnvelope;
    connect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
};
export type conversationsUpdateManyWithoutUsers_conversations_user_a_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput> | Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput[] | Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput[];
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput[];
    upsert?: Prisma.conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput[];
    createMany?: Prisma.conversationsCreateManyUsers_conversations_user_a_idTousersInputEnvelope;
    set?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    disconnect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    delete?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    connect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    update?: Prisma.conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput[];
    updateMany?: Prisma.conversationsUpdateManyWithWhereWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsUpdateManyWithWhereWithoutUsers_conversations_user_a_idTousersInput[];
    deleteMany?: Prisma.conversationsScalarWhereInput | Prisma.conversationsScalarWhereInput[];
};
export type conversationsUpdateManyWithoutUsers_conversations_user_b_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput> | Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput[] | Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput[];
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput[];
    upsert?: Prisma.conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput[];
    createMany?: Prisma.conversationsCreateManyUsers_conversations_user_b_idTousersInputEnvelope;
    set?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    disconnect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    delete?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    connect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    update?: Prisma.conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput[];
    updateMany?: Prisma.conversationsUpdateManyWithWhereWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsUpdateManyWithWhereWithoutUsers_conversations_user_b_idTousersInput[];
    deleteMany?: Prisma.conversationsScalarWhereInput | Prisma.conversationsScalarWhereInput[];
};
export type conversationsUncheckedUpdateManyWithoutUsers_conversations_user_a_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput> | Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput[] | Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput[];
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput[];
    upsert?: Prisma.conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput[];
    createMany?: Prisma.conversationsCreateManyUsers_conversations_user_a_idTousersInputEnvelope;
    set?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    disconnect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    delete?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    connect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    update?: Prisma.conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput[];
    updateMany?: Prisma.conversationsUpdateManyWithWhereWithoutUsers_conversations_user_a_idTousersInput | Prisma.conversationsUpdateManyWithWhereWithoutUsers_conversations_user_a_idTousersInput[];
    deleteMany?: Prisma.conversationsScalarWhereInput | Prisma.conversationsScalarWhereInput[];
};
export type conversationsUncheckedUpdateManyWithoutUsers_conversations_user_b_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput> | Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput[] | Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput[];
    connectOrCreate?: Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput[];
    upsert?: Prisma.conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput[];
    createMany?: Prisma.conversationsCreateManyUsers_conversations_user_b_idTousersInputEnvelope;
    set?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    disconnect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    delete?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    connect?: Prisma.conversationsWhereUniqueInput | Prisma.conversationsWhereUniqueInput[];
    update?: Prisma.conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput[];
    updateMany?: Prisma.conversationsUpdateManyWithWhereWithoutUsers_conversations_user_b_idTousersInput | Prisma.conversationsUpdateManyWithWhereWithoutUsers_conversations_user_b_idTousersInput[];
    deleteMany?: Prisma.conversationsScalarWhereInput | Prisma.conversationsScalarWhereInput[];
};
export type conversationsCreateWithoutMessagesInput = {
    id?: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
    users_conversations_user_a_idTousers: Prisma.usersCreateNestedOneWithoutConversations_conversations_user_a_idTousersInput;
    users_conversations_user_b_idTousers: Prisma.usersCreateNestedOneWithoutConversations_conversations_user_b_idTousersInput;
};
export type conversationsUncheckedCreateWithoutMessagesInput = {
    id?: string;
    user_a_id: string;
    user_b_id: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
};
export type conversationsCreateOrConnectWithoutMessagesInput = {
    where: Prisma.conversationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.conversationsCreateWithoutMessagesInput, Prisma.conversationsUncheckedCreateWithoutMessagesInput>;
};
export type conversationsUpsertWithoutMessagesInput = {
    update: Prisma.XOR<Prisma.conversationsUpdateWithoutMessagesInput, Prisma.conversationsUncheckedUpdateWithoutMessagesInput>;
    create: Prisma.XOR<Prisma.conversationsCreateWithoutMessagesInput, Prisma.conversationsUncheckedCreateWithoutMessagesInput>;
    where?: Prisma.conversationsWhereInput;
};
export type conversationsUpdateToOneWithWhereWithoutMessagesInput = {
    where?: Prisma.conversationsWhereInput;
    data: Prisma.XOR<Prisma.conversationsUpdateWithoutMessagesInput, Prisma.conversationsUncheckedUpdateWithoutMessagesInput>;
};
export type conversationsUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_conversations_user_a_idTousers?: Prisma.usersUpdateOneRequiredWithoutConversations_conversations_user_a_idTousersNestedInput;
    users_conversations_user_b_idTousers?: Prisma.usersUpdateOneRequiredWithoutConversations_conversations_user_b_idTousersNestedInput;
};
export type conversationsUncheckedUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_a_id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_b_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type conversationsCreateWithoutUsers_conversations_user_a_idTousersInput = {
    id?: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
    users_conversations_user_b_idTousers: Prisma.usersCreateNestedOneWithoutConversations_conversations_user_b_idTousersInput;
    messages?: Prisma.messagesCreateNestedManyWithoutConversationsInput;
};
export type conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput = {
    id?: string;
    user_b_id: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
    messages?: Prisma.messagesUncheckedCreateNestedManyWithoutConversationsInput;
};
export type conversationsCreateOrConnectWithoutUsers_conversations_user_a_idTousersInput = {
    where: Prisma.conversationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput>;
};
export type conversationsCreateManyUsers_conversations_user_a_idTousersInputEnvelope = {
    data: Prisma.conversationsCreateManyUsers_conversations_user_a_idTousersInput | Prisma.conversationsCreateManyUsers_conversations_user_a_idTousersInput[];
    skipDuplicates?: boolean;
};
export type conversationsCreateWithoutUsers_conversations_user_b_idTousersInput = {
    id?: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
    users_conversations_user_a_idTousers: Prisma.usersCreateNestedOneWithoutConversations_conversations_user_a_idTousersInput;
    messages?: Prisma.messagesCreateNestedManyWithoutConversationsInput;
};
export type conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput = {
    id?: string;
    user_a_id: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
    messages?: Prisma.messagesUncheckedCreateNestedManyWithoutConversationsInput;
};
export type conversationsCreateOrConnectWithoutUsers_conversations_user_b_idTousersInput = {
    where: Prisma.conversationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput>;
};
export type conversationsCreateManyUsers_conversations_user_b_idTousersInputEnvelope = {
    data: Prisma.conversationsCreateManyUsers_conversations_user_b_idTousersInput | Prisma.conversationsCreateManyUsers_conversations_user_b_idTousersInput[];
    skipDuplicates?: boolean;
};
export type conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput = {
    where: Prisma.conversationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.conversationsUpdateWithoutUsers_conversations_user_a_idTousersInput, Prisma.conversationsUncheckedUpdateWithoutUsers_conversations_user_a_idTousersInput>;
    create: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_a_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_a_idTousersInput>;
};
export type conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_a_idTousersInput = {
    where: Prisma.conversationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.conversationsUpdateWithoutUsers_conversations_user_a_idTousersInput, Prisma.conversationsUncheckedUpdateWithoutUsers_conversations_user_a_idTousersInput>;
};
export type conversationsUpdateManyWithWhereWithoutUsers_conversations_user_a_idTousersInput = {
    where: Prisma.conversationsScalarWhereInput;
    data: Prisma.XOR<Prisma.conversationsUpdateManyMutationInput, Prisma.conversationsUncheckedUpdateManyWithoutUsers_conversations_user_a_idTousersInput>;
};
export type conversationsScalarWhereInput = {
    AND?: Prisma.conversationsScalarWhereInput | Prisma.conversationsScalarWhereInput[];
    OR?: Prisma.conversationsScalarWhereInput[];
    NOT?: Prisma.conversationsScalarWhereInput | Prisma.conversationsScalarWhereInput[];
    id?: Prisma.UuidFilter<"conversations"> | string;
    user_a_id?: Prisma.UuidFilter<"conversations"> | string;
    user_b_id?: Prisma.UuidFilter<"conversations"> | string;
    last_message_at?: Prisma.DateTimeNullableFilter<"conversations"> | Date | string | null;
    created_at?: Prisma.DateTimeFilter<"conversations"> | Date | string;
};
export type conversationsUpsertWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput = {
    where: Prisma.conversationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.conversationsUpdateWithoutUsers_conversations_user_b_idTousersInput, Prisma.conversationsUncheckedUpdateWithoutUsers_conversations_user_b_idTousersInput>;
    create: Prisma.XOR<Prisma.conversationsCreateWithoutUsers_conversations_user_b_idTousersInput, Prisma.conversationsUncheckedCreateWithoutUsers_conversations_user_b_idTousersInput>;
};
export type conversationsUpdateWithWhereUniqueWithoutUsers_conversations_user_b_idTousersInput = {
    where: Prisma.conversationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.conversationsUpdateWithoutUsers_conversations_user_b_idTousersInput, Prisma.conversationsUncheckedUpdateWithoutUsers_conversations_user_b_idTousersInput>;
};
export type conversationsUpdateManyWithWhereWithoutUsers_conversations_user_b_idTousersInput = {
    where: Prisma.conversationsScalarWhereInput;
    data: Prisma.XOR<Prisma.conversationsUpdateManyMutationInput, Prisma.conversationsUncheckedUpdateManyWithoutUsers_conversations_user_b_idTousersInput>;
};
export type conversationsCreateManyUsers_conversations_user_a_idTousersInput = {
    id?: string;
    user_b_id: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
};
export type conversationsCreateManyUsers_conversations_user_b_idTousersInput = {
    id?: string;
    user_a_id: string;
    last_message_at?: Date | string | null;
    created_at?: Date | string;
};
export type conversationsUpdateWithoutUsers_conversations_user_a_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_conversations_user_b_idTousers?: Prisma.usersUpdateOneRequiredWithoutConversations_conversations_user_b_idTousersNestedInput;
    messages?: Prisma.messagesUpdateManyWithoutConversationsNestedInput;
};
export type conversationsUncheckedUpdateWithoutUsers_conversations_user_a_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_b_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.messagesUncheckedUpdateManyWithoutConversationsNestedInput;
};
export type conversationsUncheckedUpdateManyWithoutUsers_conversations_user_a_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_b_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type conversationsUpdateWithoutUsers_conversations_user_b_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_conversations_user_a_idTousers?: Prisma.usersUpdateOneRequiredWithoutConversations_conversations_user_a_idTousersNestedInput;
    messages?: Prisma.messagesUpdateManyWithoutConversationsNestedInput;
};
export type conversationsUncheckedUpdateWithoutUsers_conversations_user_b_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_a_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.messagesUncheckedUpdateManyWithoutConversationsNestedInput;
};
export type conversationsUncheckedUpdateManyWithoutUsers_conversations_user_b_idTousersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_a_id?: Prisma.StringFieldUpdateOperationsInput | string;
    last_message_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ConversationsCountOutputType = {
    messages: number;
};
export type ConversationsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    messages?: boolean | ConversationsCountOutputTypeCountMessagesArgs;
};
export type ConversationsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ConversationsCountOutputTypeSelect<ExtArgs> | null;
};
export type ConversationsCountOutputTypeCountMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.messagesWhereInput;
};
export type conversationsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_a_id?: boolean;
    user_b_id?: boolean;
    last_message_at?: boolean;
    created_at?: boolean;
    users_conversations_user_a_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_conversations_user_b_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    messages?: boolean | Prisma.conversations$messagesArgs<ExtArgs>;
    _count?: boolean | Prisma.ConversationsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["conversations"]>;
export type conversationsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_a_id?: boolean;
    user_b_id?: boolean;
    last_message_at?: boolean;
    created_at?: boolean;
    users_conversations_user_a_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_conversations_user_b_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["conversations"]>;
export type conversationsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_a_id?: boolean;
    user_b_id?: boolean;
    last_message_at?: boolean;
    created_at?: boolean;
    users_conversations_user_a_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_conversations_user_b_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["conversations"]>;
export type conversationsSelectScalar = {
    id?: boolean;
    user_a_id?: boolean;
    user_b_id?: boolean;
    last_message_at?: boolean;
    created_at?: boolean;
};
export type conversationsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_a_id" | "user_b_id" | "last_message_at" | "created_at", ExtArgs["result"]["conversations"]>;
export type conversationsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_conversations_user_a_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_conversations_user_b_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    messages?: boolean | Prisma.conversations$messagesArgs<ExtArgs>;
    _count?: boolean | Prisma.ConversationsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type conversationsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_conversations_user_a_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_conversations_user_b_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type conversationsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_conversations_user_a_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_conversations_user_b_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $conversationsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "conversations";
    objects: {
        users_conversations_user_a_idTousers: Prisma.$usersPayload<ExtArgs>;
        users_conversations_user_b_idTousers: Prisma.$usersPayload<ExtArgs>;
        messages: Prisma.$messagesPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_a_id: string;
        user_b_id: string;
        last_message_at: Date | null;
        created_at: Date;
    }, ExtArgs["result"]["conversations"]>;
    composites: {};
};
export type conversationsGetPayload<S extends boolean | null | undefined | conversationsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$conversationsPayload, S>;
export type conversationsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<conversationsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ConversationsCountAggregateInputType | true;
};
export interface conversationsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['conversations'];
        meta: {
            name: 'conversations';
        };
    };
    findUnique<T extends conversationsFindUniqueArgs>(args: Prisma.SelectSubset<T, conversationsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends conversationsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, conversationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends conversationsFindFirstArgs>(args?: Prisma.SelectSubset<T, conversationsFindFirstArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends conversationsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, conversationsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends conversationsFindManyArgs>(args?: Prisma.SelectSubset<T, conversationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends conversationsCreateArgs>(args: Prisma.SelectSubset<T, conversationsCreateArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends conversationsCreateManyArgs>(args?: Prisma.SelectSubset<T, conversationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends conversationsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, conversationsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends conversationsDeleteArgs>(args: Prisma.SelectSubset<T, conversationsDeleteArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends conversationsUpdateArgs>(args: Prisma.SelectSubset<T, conversationsUpdateArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends conversationsDeleteManyArgs>(args?: Prisma.SelectSubset<T, conversationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends conversationsUpdateManyArgs>(args: Prisma.SelectSubset<T, conversationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends conversationsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, conversationsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends conversationsUpsertArgs>(args: Prisma.SelectSubset<T, conversationsUpsertArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends conversationsCountArgs>(args?: Prisma.Subset<T, conversationsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ConversationsCountAggregateOutputType> : number>;
    aggregate<T extends ConversationsAggregateArgs>(args: Prisma.Subset<T, ConversationsAggregateArgs>): Prisma.PrismaPromise<GetConversationsAggregateType<T>>;
    groupBy<T extends conversationsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: conversationsGroupByArgs['orderBy'];
    } : {
        orderBy?: conversationsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, conversationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetConversationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: conversationsFieldRefs;
}
export interface Prisma__conversationsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users_conversations_user_a_idTousers<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users_conversations_user_b_idTousers<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    messages<T extends Prisma.conversations$messagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conversations$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface conversationsFieldRefs {
    readonly id: Prisma.FieldRef<"conversations", 'String'>;
    readonly user_a_id: Prisma.FieldRef<"conversations", 'String'>;
    readonly user_b_id: Prisma.FieldRef<"conversations", 'String'>;
    readonly last_message_at: Prisma.FieldRef<"conversations", 'DateTime'>;
    readonly created_at: Prisma.FieldRef<"conversations", 'DateTime'>;
}
export type conversationsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    where: Prisma.conversationsWhereUniqueInput;
};
export type conversationsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    where: Prisma.conversationsWhereUniqueInput;
};
export type conversationsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    where?: Prisma.conversationsWhereInput;
    orderBy?: Prisma.conversationsOrderByWithRelationInput | Prisma.conversationsOrderByWithRelationInput[];
    cursor?: Prisma.conversationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ConversationsScalarFieldEnum | Prisma.ConversationsScalarFieldEnum[];
};
export type conversationsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    where?: Prisma.conversationsWhereInput;
    orderBy?: Prisma.conversationsOrderByWithRelationInput | Prisma.conversationsOrderByWithRelationInput[];
    cursor?: Prisma.conversationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ConversationsScalarFieldEnum | Prisma.ConversationsScalarFieldEnum[];
};
export type conversationsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    where?: Prisma.conversationsWhereInput;
    orderBy?: Prisma.conversationsOrderByWithRelationInput | Prisma.conversationsOrderByWithRelationInput[];
    cursor?: Prisma.conversationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ConversationsScalarFieldEnum | Prisma.ConversationsScalarFieldEnum[];
};
export type conversationsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.conversationsCreateInput, Prisma.conversationsUncheckedCreateInput>;
};
export type conversationsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.conversationsCreateManyInput | Prisma.conversationsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type conversationsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    data: Prisma.conversationsCreateManyInput | Prisma.conversationsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.conversationsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type conversationsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.conversationsUpdateInput, Prisma.conversationsUncheckedUpdateInput>;
    where: Prisma.conversationsWhereUniqueInput;
};
export type conversationsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.conversationsUpdateManyMutationInput, Prisma.conversationsUncheckedUpdateManyInput>;
    where?: Prisma.conversationsWhereInput;
    limit?: number;
};
export type conversationsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.conversationsUpdateManyMutationInput, Prisma.conversationsUncheckedUpdateManyInput>;
    where?: Prisma.conversationsWhereInput;
    limit?: number;
    include?: Prisma.conversationsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type conversationsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    where: Prisma.conversationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.conversationsCreateInput, Prisma.conversationsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.conversationsUpdateInput, Prisma.conversationsUncheckedUpdateInput>;
};
export type conversationsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
    where: Prisma.conversationsWhereUniqueInput;
};
export type conversationsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.conversationsWhereInput;
    limit?: number;
};
export type conversations$messagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelect<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    include?: Prisma.messagesInclude<ExtArgs> | null;
    where?: Prisma.messagesWhereInput;
    orderBy?: Prisma.messagesOrderByWithRelationInput | Prisma.messagesOrderByWithRelationInput[];
    cursor?: Prisma.messagesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MessagesScalarFieldEnum | Prisma.MessagesScalarFieldEnum[];
};
export type conversationsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.conversationsSelect<ExtArgs> | null;
    omit?: Prisma.conversationsOmit<ExtArgs> | null;
    include?: Prisma.conversationsInclude<ExtArgs> | null;
};
