import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type messagesModel = runtime.Types.Result.DefaultSelection<Prisma.$messagesPayload>;
export type AggregateMessages = {
    _count: MessagesCountAggregateOutputType | null;
    _min: MessagesMinAggregateOutputType | null;
    _max: MessagesMaxAggregateOutputType | null;
};
export type MessagesMinAggregateOutputType = {
    id: string | null;
    conversation_id: string | null;
    sender_id: string | null;
    content: string | null;
    created_at: Date | null;
    read_at: Date | null;
};
export type MessagesMaxAggregateOutputType = {
    id: string | null;
    conversation_id: string | null;
    sender_id: string | null;
    content: string | null;
    created_at: Date | null;
    read_at: Date | null;
};
export type MessagesCountAggregateOutputType = {
    id: number;
    conversation_id: number;
    sender_id: number;
    content: number;
    created_at: number;
    read_at: number;
    _all: number;
};
export type MessagesMinAggregateInputType = {
    id?: true;
    conversation_id?: true;
    sender_id?: true;
    content?: true;
    created_at?: true;
    read_at?: true;
};
export type MessagesMaxAggregateInputType = {
    id?: true;
    conversation_id?: true;
    sender_id?: true;
    content?: true;
    created_at?: true;
    read_at?: true;
};
export type MessagesCountAggregateInputType = {
    id?: true;
    conversation_id?: true;
    sender_id?: true;
    content?: true;
    created_at?: true;
    read_at?: true;
    _all?: true;
};
export type MessagesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.messagesWhereInput;
    orderBy?: Prisma.messagesOrderByWithRelationInput | Prisma.messagesOrderByWithRelationInput[];
    cursor?: Prisma.messagesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MessagesCountAggregateInputType;
    _min?: MessagesMinAggregateInputType;
    _max?: MessagesMaxAggregateInputType;
};
export type GetMessagesAggregateType<T extends MessagesAggregateArgs> = {
    [P in keyof T & keyof AggregateMessages]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMessages[P]> : Prisma.GetScalarType<T[P], AggregateMessages[P]>;
};
export type messagesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.messagesWhereInput;
    orderBy?: Prisma.messagesOrderByWithAggregationInput | Prisma.messagesOrderByWithAggregationInput[];
    by: Prisma.MessagesScalarFieldEnum[] | Prisma.MessagesScalarFieldEnum;
    having?: Prisma.messagesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MessagesCountAggregateInputType | true;
    _min?: MessagesMinAggregateInputType;
    _max?: MessagesMaxAggregateInputType;
};
export type MessagesGroupByOutputType = {
    id: string;
    conversation_id: string;
    sender_id: string;
    content: string;
    created_at: Date;
    read_at: Date | null;
    _count: MessagesCountAggregateOutputType | null;
    _min: MessagesMinAggregateOutputType | null;
    _max: MessagesMaxAggregateOutputType | null;
};
export type GetMessagesGroupByPayload<T extends messagesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MessagesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MessagesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MessagesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MessagesGroupByOutputType[P]>;
}>>;
export type messagesWhereInput = {
    AND?: Prisma.messagesWhereInput | Prisma.messagesWhereInput[];
    OR?: Prisma.messagesWhereInput[];
    NOT?: Prisma.messagesWhereInput | Prisma.messagesWhereInput[];
    id?: Prisma.UuidFilter<"messages"> | string;
    conversation_id?: Prisma.UuidFilter<"messages"> | string;
    sender_id?: Prisma.UuidFilter<"messages"> | string;
    content?: Prisma.StringFilter<"messages"> | string;
    created_at?: Prisma.DateTimeFilter<"messages"> | Date | string;
    read_at?: Prisma.DateTimeNullableFilter<"messages"> | Date | string | null;
    conversations?: Prisma.XOR<Prisma.ConversationsScalarRelationFilter, Prisma.conversationsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type messagesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    conversation_id?: Prisma.SortOrder;
    sender_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    read_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    conversations?: Prisma.conversationsOrderByWithRelationInput;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type messagesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.messagesWhereInput | Prisma.messagesWhereInput[];
    OR?: Prisma.messagesWhereInput[];
    NOT?: Prisma.messagesWhereInput | Prisma.messagesWhereInput[];
    conversation_id?: Prisma.UuidFilter<"messages"> | string;
    sender_id?: Prisma.UuidFilter<"messages"> | string;
    content?: Prisma.StringFilter<"messages"> | string;
    created_at?: Prisma.DateTimeFilter<"messages"> | Date | string;
    read_at?: Prisma.DateTimeNullableFilter<"messages"> | Date | string | null;
    conversations?: Prisma.XOR<Prisma.ConversationsScalarRelationFilter, Prisma.conversationsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "id">;
export type messagesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    conversation_id?: Prisma.SortOrder;
    sender_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    read_at?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.messagesCountOrderByAggregateInput;
    _max?: Prisma.messagesMaxOrderByAggregateInput;
    _min?: Prisma.messagesMinOrderByAggregateInput;
};
export type messagesScalarWhereWithAggregatesInput = {
    AND?: Prisma.messagesScalarWhereWithAggregatesInput | Prisma.messagesScalarWhereWithAggregatesInput[];
    OR?: Prisma.messagesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.messagesScalarWhereWithAggregatesInput | Prisma.messagesScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"messages"> | string;
    conversation_id?: Prisma.UuidWithAggregatesFilter<"messages"> | string;
    sender_id?: Prisma.UuidWithAggregatesFilter<"messages"> | string;
    content?: Prisma.StringWithAggregatesFilter<"messages"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"messages"> | Date | string;
    read_at?: Prisma.DateTimeNullableWithAggregatesFilter<"messages"> | Date | string | null;
};
export type messagesCreateInput = {
    id?: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
    conversations: Prisma.conversationsCreateNestedOneWithoutMessagesInput;
    users: Prisma.usersCreateNestedOneWithoutMessagesInput;
};
export type messagesUncheckedCreateInput = {
    id?: string;
    conversation_id: string;
    sender_id: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
};
export type messagesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conversations?: Prisma.conversationsUpdateOneRequiredWithoutMessagesNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutMessagesNestedInput;
};
export type messagesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    conversation_id?: Prisma.StringFieldUpdateOperationsInput | string;
    sender_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type messagesCreateManyInput = {
    id?: string;
    conversation_id: string;
    sender_id: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
};
export type messagesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type messagesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    conversation_id?: Prisma.StringFieldUpdateOperationsInput | string;
    sender_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type MessagesListRelationFilter = {
    every?: Prisma.messagesWhereInput;
    some?: Prisma.messagesWhereInput;
    none?: Prisma.messagesWhereInput;
};
export type messagesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type messagesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    conversation_id?: Prisma.SortOrder;
    sender_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    read_at?: Prisma.SortOrder;
};
export type messagesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    conversation_id?: Prisma.SortOrder;
    sender_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    read_at?: Prisma.SortOrder;
};
export type messagesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    conversation_id?: Prisma.SortOrder;
    sender_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    read_at?: Prisma.SortOrder;
};
export type messagesCreateNestedManyWithoutConversationsInput = {
    create?: Prisma.XOR<Prisma.messagesCreateWithoutConversationsInput, Prisma.messagesUncheckedCreateWithoutConversationsInput> | Prisma.messagesCreateWithoutConversationsInput[] | Prisma.messagesUncheckedCreateWithoutConversationsInput[];
    connectOrCreate?: Prisma.messagesCreateOrConnectWithoutConversationsInput | Prisma.messagesCreateOrConnectWithoutConversationsInput[];
    createMany?: Prisma.messagesCreateManyConversationsInputEnvelope;
    connect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
};
export type messagesUncheckedCreateNestedManyWithoutConversationsInput = {
    create?: Prisma.XOR<Prisma.messagesCreateWithoutConversationsInput, Prisma.messagesUncheckedCreateWithoutConversationsInput> | Prisma.messagesCreateWithoutConversationsInput[] | Prisma.messagesUncheckedCreateWithoutConversationsInput[];
    connectOrCreate?: Prisma.messagesCreateOrConnectWithoutConversationsInput | Prisma.messagesCreateOrConnectWithoutConversationsInput[];
    createMany?: Prisma.messagesCreateManyConversationsInputEnvelope;
    connect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
};
export type messagesUpdateManyWithoutConversationsNestedInput = {
    create?: Prisma.XOR<Prisma.messagesCreateWithoutConversationsInput, Prisma.messagesUncheckedCreateWithoutConversationsInput> | Prisma.messagesCreateWithoutConversationsInput[] | Prisma.messagesUncheckedCreateWithoutConversationsInput[];
    connectOrCreate?: Prisma.messagesCreateOrConnectWithoutConversationsInput | Prisma.messagesCreateOrConnectWithoutConversationsInput[];
    upsert?: Prisma.messagesUpsertWithWhereUniqueWithoutConversationsInput | Prisma.messagesUpsertWithWhereUniqueWithoutConversationsInput[];
    createMany?: Prisma.messagesCreateManyConversationsInputEnvelope;
    set?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    disconnect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    delete?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    connect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    update?: Prisma.messagesUpdateWithWhereUniqueWithoutConversationsInput | Prisma.messagesUpdateWithWhereUniqueWithoutConversationsInput[];
    updateMany?: Prisma.messagesUpdateManyWithWhereWithoutConversationsInput | Prisma.messagesUpdateManyWithWhereWithoutConversationsInput[];
    deleteMany?: Prisma.messagesScalarWhereInput | Prisma.messagesScalarWhereInput[];
};
export type messagesUncheckedUpdateManyWithoutConversationsNestedInput = {
    create?: Prisma.XOR<Prisma.messagesCreateWithoutConversationsInput, Prisma.messagesUncheckedCreateWithoutConversationsInput> | Prisma.messagesCreateWithoutConversationsInput[] | Prisma.messagesUncheckedCreateWithoutConversationsInput[];
    connectOrCreate?: Prisma.messagesCreateOrConnectWithoutConversationsInput | Prisma.messagesCreateOrConnectWithoutConversationsInput[];
    upsert?: Prisma.messagesUpsertWithWhereUniqueWithoutConversationsInput | Prisma.messagesUpsertWithWhereUniqueWithoutConversationsInput[];
    createMany?: Prisma.messagesCreateManyConversationsInputEnvelope;
    set?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    disconnect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    delete?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    connect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    update?: Prisma.messagesUpdateWithWhereUniqueWithoutConversationsInput | Prisma.messagesUpdateWithWhereUniqueWithoutConversationsInput[];
    updateMany?: Prisma.messagesUpdateManyWithWhereWithoutConversationsInput | Prisma.messagesUpdateManyWithWhereWithoutConversationsInput[];
    deleteMany?: Prisma.messagesScalarWhereInput | Prisma.messagesScalarWhereInput[];
};
export type messagesCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.messagesCreateWithoutUsersInput, Prisma.messagesUncheckedCreateWithoutUsersInput> | Prisma.messagesCreateWithoutUsersInput[] | Prisma.messagesUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.messagesCreateOrConnectWithoutUsersInput | Prisma.messagesCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.messagesCreateManyUsersInputEnvelope;
    connect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
};
export type messagesUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.messagesCreateWithoutUsersInput, Prisma.messagesUncheckedCreateWithoutUsersInput> | Prisma.messagesCreateWithoutUsersInput[] | Prisma.messagesUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.messagesCreateOrConnectWithoutUsersInput | Prisma.messagesCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.messagesCreateManyUsersInputEnvelope;
    connect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
};
export type messagesUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.messagesCreateWithoutUsersInput, Prisma.messagesUncheckedCreateWithoutUsersInput> | Prisma.messagesCreateWithoutUsersInput[] | Prisma.messagesUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.messagesCreateOrConnectWithoutUsersInput | Prisma.messagesCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.messagesUpsertWithWhereUniqueWithoutUsersInput | Prisma.messagesUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.messagesCreateManyUsersInputEnvelope;
    set?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    disconnect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    delete?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    connect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    update?: Prisma.messagesUpdateWithWhereUniqueWithoutUsersInput | Prisma.messagesUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.messagesUpdateManyWithWhereWithoutUsersInput | Prisma.messagesUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.messagesScalarWhereInput | Prisma.messagesScalarWhereInput[];
};
export type messagesUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.messagesCreateWithoutUsersInput, Prisma.messagesUncheckedCreateWithoutUsersInput> | Prisma.messagesCreateWithoutUsersInput[] | Prisma.messagesUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.messagesCreateOrConnectWithoutUsersInput | Prisma.messagesCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.messagesUpsertWithWhereUniqueWithoutUsersInput | Prisma.messagesUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.messagesCreateManyUsersInputEnvelope;
    set?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    disconnect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    delete?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    connect?: Prisma.messagesWhereUniqueInput | Prisma.messagesWhereUniqueInput[];
    update?: Prisma.messagesUpdateWithWhereUniqueWithoutUsersInput | Prisma.messagesUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.messagesUpdateManyWithWhereWithoutUsersInput | Prisma.messagesUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.messagesScalarWhereInput | Prisma.messagesScalarWhereInput[];
};
export type messagesCreateWithoutConversationsInput = {
    id?: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
    users: Prisma.usersCreateNestedOneWithoutMessagesInput;
};
export type messagesUncheckedCreateWithoutConversationsInput = {
    id?: string;
    sender_id: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
};
export type messagesCreateOrConnectWithoutConversationsInput = {
    where: Prisma.messagesWhereUniqueInput;
    create: Prisma.XOR<Prisma.messagesCreateWithoutConversationsInput, Prisma.messagesUncheckedCreateWithoutConversationsInput>;
};
export type messagesCreateManyConversationsInputEnvelope = {
    data: Prisma.messagesCreateManyConversationsInput | Prisma.messagesCreateManyConversationsInput[];
    skipDuplicates?: boolean;
};
export type messagesUpsertWithWhereUniqueWithoutConversationsInput = {
    where: Prisma.messagesWhereUniqueInput;
    update: Prisma.XOR<Prisma.messagesUpdateWithoutConversationsInput, Prisma.messagesUncheckedUpdateWithoutConversationsInput>;
    create: Prisma.XOR<Prisma.messagesCreateWithoutConversationsInput, Prisma.messagesUncheckedCreateWithoutConversationsInput>;
};
export type messagesUpdateWithWhereUniqueWithoutConversationsInput = {
    where: Prisma.messagesWhereUniqueInput;
    data: Prisma.XOR<Prisma.messagesUpdateWithoutConversationsInput, Prisma.messagesUncheckedUpdateWithoutConversationsInput>;
};
export type messagesUpdateManyWithWhereWithoutConversationsInput = {
    where: Prisma.messagesScalarWhereInput;
    data: Prisma.XOR<Prisma.messagesUpdateManyMutationInput, Prisma.messagesUncheckedUpdateManyWithoutConversationsInput>;
};
export type messagesScalarWhereInput = {
    AND?: Prisma.messagesScalarWhereInput | Prisma.messagesScalarWhereInput[];
    OR?: Prisma.messagesScalarWhereInput[];
    NOT?: Prisma.messagesScalarWhereInput | Prisma.messagesScalarWhereInput[];
    id?: Prisma.UuidFilter<"messages"> | string;
    conversation_id?: Prisma.UuidFilter<"messages"> | string;
    sender_id?: Prisma.UuidFilter<"messages"> | string;
    content?: Prisma.StringFilter<"messages"> | string;
    created_at?: Prisma.DateTimeFilter<"messages"> | Date | string;
    read_at?: Prisma.DateTimeNullableFilter<"messages"> | Date | string | null;
};
export type messagesCreateWithoutUsersInput = {
    id?: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
    conversations: Prisma.conversationsCreateNestedOneWithoutMessagesInput;
};
export type messagesUncheckedCreateWithoutUsersInput = {
    id?: string;
    conversation_id: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
};
export type messagesCreateOrConnectWithoutUsersInput = {
    where: Prisma.messagesWhereUniqueInput;
    create: Prisma.XOR<Prisma.messagesCreateWithoutUsersInput, Prisma.messagesUncheckedCreateWithoutUsersInput>;
};
export type messagesCreateManyUsersInputEnvelope = {
    data: Prisma.messagesCreateManyUsersInput | Prisma.messagesCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type messagesUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.messagesWhereUniqueInput;
    update: Prisma.XOR<Prisma.messagesUpdateWithoutUsersInput, Prisma.messagesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.messagesCreateWithoutUsersInput, Prisma.messagesUncheckedCreateWithoutUsersInput>;
};
export type messagesUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.messagesWhereUniqueInput;
    data: Prisma.XOR<Prisma.messagesUpdateWithoutUsersInput, Prisma.messagesUncheckedUpdateWithoutUsersInput>;
};
export type messagesUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.messagesScalarWhereInput;
    data: Prisma.XOR<Prisma.messagesUpdateManyMutationInput, Prisma.messagesUncheckedUpdateManyWithoutUsersInput>;
};
export type messagesCreateManyConversationsInput = {
    id?: string;
    sender_id: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
};
export type messagesUpdateWithoutConversationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutMessagesNestedInput;
};
export type messagesUncheckedUpdateWithoutConversationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sender_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type messagesUncheckedUpdateManyWithoutConversationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sender_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type messagesCreateManyUsersInput = {
    id?: string;
    conversation_id: string;
    content: string;
    created_at?: Date | string;
    read_at?: Date | string | null;
};
export type messagesUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    conversations?: Prisma.conversationsUpdateOneRequiredWithoutMessagesNestedInput;
};
export type messagesUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    conversation_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type messagesUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    conversation_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    read_at?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type messagesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    conversation_id?: boolean;
    sender_id?: boolean;
    content?: boolean;
    created_at?: boolean;
    read_at?: boolean;
    conversations?: boolean | Prisma.conversationsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["messages"]>;
export type messagesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    conversation_id?: boolean;
    sender_id?: boolean;
    content?: boolean;
    created_at?: boolean;
    read_at?: boolean;
    conversations?: boolean | Prisma.conversationsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["messages"]>;
export type messagesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    conversation_id?: boolean;
    sender_id?: boolean;
    content?: boolean;
    created_at?: boolean;
    read_at?: boolean;
    conversations?: boolean | Prisma.conversationsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["messages"]>;
export type messagesSelectScalar = {
    id?: boolean;
    conversation_id?: boolean;
    sender_id?: boolean;
    content?: boolean;
    created_at?: boolean;
    read_at?: boolean;
};
export type messagesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "conversation_id" | "sender_id" | "content" | "created_at" | "read_at", ExtArgs["result"]["messages"]>;
export type messagesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conversations?: boolean | Prisma.conversationsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type messagesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conversations?: boolean | Prisma.conversationsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type messagesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    conversations?: boolean | Prisma.conversationsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $messagesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "messages";
    objects: {
        conversations: Prisma.$conversationsPayload<ExtArgs>;
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        conversation_id: string;
        sender_id: string;
        content: string;
        created_at: Date;
        read_at: Date | null;
    }, ExtArgs["result"]["messages"]>;
    composites: {};
};
export type messagesGetPayload<S extends boolean | null | undefined | messagesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$messagesPayload, S>;
export type messagesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<messagesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MessagesCountAggregateInputType | true;
};
export interface messagesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['messages'];
        meta: {
            name: 'messages';
        };
    };
    findUnique<T extends messagesFindUniqueArgs>(args: Prisma.SelectSubset<T, messagesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__messagesClient<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends messagesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, messagesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__messagesClient<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends messagesFindFirstArgs>(args?: Prisma.SelectSubset<T, messagesFindFirstArgs<ExtArgs>>): Prisma.Prisma__messagesClient<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends messagesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, messagesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__messagesClient<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends messagesFindManyArgs>(args?: Prisma.SelectSubset<T, messagesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends messagesCreateArgs>(args: Prisma.SelectSubset<T, messagesCreateArgs<ExtArgs>>): Prisma.Prisma__messagesClient<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends messagesCreateManyArgs>(args?: Prisma.SelectSubset<T, messagesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends messagesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, messagesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends messagesDeleteArgs>(args: Prisma.SelectSubset<T, messagesDeleteArgs<ExtArgs>>): Prisma.Prisma__messagesClient<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends messagesUpdateArgs>(args: Prisma.SelectSubset<T, messagesUpdateArgs<ExtArgs>>): Prisma.Prisma__messagesClient<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends messagesDeleteManyArgs>(args?: Prisma.SelectSubset<T, messagesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends messagesUpdateManyArgs>(args: Prisma.SelectSubset<T, messagesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends messagesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, messagesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends messagesUpsertArgs>(args: Prisma.SelectSubset<T, messagesUpsertArgs<ExtArgs>>): Prisma.Prisma__messagesClient<runtime.Types.Result.GetResult<Prisma.$messagesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends messagesCountArgs>(args?: Prisma.Subset<T, messagesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MessagesCountAggregateOutputType> : number>;
    aggregate<T extends MessagesAggregateArgs>(args: Prisma.Subset<T, MessagesAggregateArgs>): Prisma.PrismaPromise<GetMessagesAggregateType<T>>;
    groupBy<T extends messagesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: messagesGroupByArgs['orderBy'];
    } : {
        orderBy?: messagesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, messagesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMessagesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: messagesFieldRefs;
}
export interface Prisma__messagesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    conversations<T extends Prisma.conversationsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.conversationsDefaultArgs<ExtArgs>>): Prisma.Prisma__conversationsClient<runtime.Types.Result.GetResult<Prisma.$conversationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface messagesFieldRefs {
    readonly id: Prisma.FieldRef<"messages", 'String'>;
    readonly conversation_id: Prisma.FieldRef<"messages", 'String'>;
    readonly sender_id: Prisma.FieldRef<"messages", 'String'>;
    readonly content: Prisma.FieldRef<"messages", 'String'>;
    readonly created_at: Prisma.FieldRef<"messages", 'DateTime'>;
    readonly read_at: Prisma.FieldRef<"messages", 'DateTime'>;
}
export type messagesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelect<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    include?: Prisma.messagesInclude<ExtArgs> | null;
    where: Prisma.messagesWhereUniqueInput;
};
export type messagesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelect<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    include?: Prisma.messagesInclude<ExtArgs> | null;
    where: Prisma.messagesWhereUniqueInput;
};
export type messagesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type messagesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type messagesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type messagesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelect<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    include?: Prisma.messagesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.messagesCreateInput, Prisma.messagesUncheckedCreateInput>;
};
export type messagesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.messagesCreateManyInput | Prisma.messagesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type messagesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    data: Prisma.messagesCreateManyInput | Prisma.messagesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.messagesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type messagesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelect<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    include?: Prisma.messagesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.messagesUpdateInput, Prisma.messagesUncheckedUpdateInput>;
    where: Prisma.messagesWhereUniqueInput;
};
export type messagesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.messagesUpdateManyMutationInput, Prisma.messagesUncheckedUpdateManyInput>;
    where?: Prisma.messagesWhereInput;
    limit?: number;
};
export type messagesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.messagesUpdateManyMutationInput, Prisma.messagesUncheckedUpdateManyInput>;
    where?: Prisma.messagesWhereInput;
    limit?: number;
    include?: Prisma.messagesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type messagesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelect<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    include?: Prisma.messagesInclude<ExtArgs> | null;
    where: Prisma.messagesWhereUniqueInput;
    create: Prisma.XOR<Prisma.messagesCreateInput, Prisma.messagesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.messagesUpdateInput, Prisma.messagesUncheckedUpdateInput>;
};
export type messagesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelect<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    include?: Prisma.messagesInclude<ExtArgs> | null;
    where: Prisma.messagesWhereUniqueInput;
};
export type messagesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.messagesWhereInput;
    limit?: number;
};
export type messagesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.messagesSelect<ExtArgs> | null;
    omit?: Prisma.messagesOmit<ExtArgs> | null;
    include?: Prisma.messagesInclude<ExtArgs> | null;
};
