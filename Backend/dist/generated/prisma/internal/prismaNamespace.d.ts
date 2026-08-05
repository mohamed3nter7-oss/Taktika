import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly analyst_profiles: "analyst_profiles";
    readonly certifications: "certifications";
    readonly cities: "cities";
    readonly club_admin_profiles: "club_admin_profiles";
    readonly club_affiliations: "club_affiliations";
    readonly clubs: "clubs";
    readonly coach_profiles: "coach_profiles";
    readonly comments: "comments";
    readonly conversations: "conversations";
    readonly countries: "countries";
    readonly follows: "follows";
    readonly leagues: "leagues";
    readonly messages: "messages";
    readonly notifications: "notifications";
    readonly player_profiles: "player_profiles";
    readonly post_likes: "post_likes";
    readonly posts: "posts";
    readonly saved_posts: "saved_posts";
    readonly scout_profiles: "scout_profiles";
    readonly therapist_profiles: "therapist_profiles";
    readonly users: "users";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "analyst_profiles" | "certifications" | "cities" | "club_admin_profiles" | "club_affiliations" | "clubs" | "coach_profiles" | "comments" | "conversations" | "countries" | "follows" | "leagues" | "messages" | "notifications" | "player_profiles" | "post_likes" | "posts" | "saved_posts" | "scout_profiles" | "therapist_profiles" | "users";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        analyst_profiles: {
            payload: Prisma.$analyst_profilesPayload<ExtArgs>;
            fields: Prisma.analyst_profilesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.analyst_profilesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.analyst_profilesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>;
                };
                findFirst: {
                    args: Prisma.analyst_profilesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.analyst_profilesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>;
                };
                findMany: {
                    args: Prisma.analyst_profilesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>[];
                };
                create: {
                    args: Prisma.analyst_profilesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>;
                };
                createMany: {
                    args: Prisma.analyst_profilesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.analyst_profilesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>[];
                };
                delete: {
                    args: Prisma.analyst_profilesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>;
                };
                update: {
                    args: Prisma.analyst_profilesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>;
                };
                deleteMany: {
                    args: Prisma.analyst_profilesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.analyst_profilesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.analyst_profilesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>[];
                };
                upsert: {
                    args: Prisma.analyst_profilesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$analyst_profilesPayload>;
                };
                aggregate: {
                    args: Prisma.Analyst_profilesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAnalyst_profiles>;
                };
                groupBy: {
                    args: Prisma.analyst_profilesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Analyst_profilesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.analyst_profilesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Analyst_profilesCountAggregateOutputType> | number;
                };
            };
        };
        certifications: {
            payload: Prisma.$certificationsPayload<ExtArgs>;
            fields: Prisma.certificationsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.certificationsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.certificationsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>;
                };
                findFirst: {
                    args: Prisma.certificationsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.certificationsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>;
                };
                findMany: {
                    args: Prisma.certificationsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>[];
                };
                create: {
                    args: Prisma.certificationsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>;
                };
                createMany: {
                    args: Prisma.certificationsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.certificationsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>[];
                };
                delete: {
                    args: Prisma.certificationsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>;
                };
                update: {
                    args: Prisma.certificationsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>;
                };
                deleteMany: {
                    args: Prisma.certificationsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.certificationsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.certificationsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>[];
                };
                upsert: {
                    args: Prisma.certificationsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$certificationsPayload>;
                };
                aggregate: {
                    args: Prisma.CertificationsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCertifications>;
                };
                groupBy: {
                    args: Prisma.certificationsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CertificationsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.certificationsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CertificationsCountAggregateOutputType> | number;
                };
            };
        };
        cities: {
            payload: Prisma.$citiesPayload<ExtArgs>;
            fields: Prisma.citiesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.citiesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.citiesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>;
                };
                findFirst: {
                    args: Prisma.citiesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.citiesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>;
                };
                findMany: {
                    args: Prisma.citiesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>[];
                };
                create: {
                    args: Prisma.citiesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>;
                };
                createMany: {
                    args: Prisma.citiesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.citiesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>[];
                };
                delete: {
                    args: Prisma.citiesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>;
                };
                update: {
                    args: Prisma.citiesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>;
                };
                deleteMany: {
                    args: Prisma.citiesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.citiesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.citiesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>[];
                };
                upsert: {
                    args: Prisma.citiesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$citiesPayload>;
                };
                aggregate: {
                    args: Prisma.CitiesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCities>;
                };
                groupBy: {
                    args: Prisma.citiesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CitiesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.citiesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CitiesCountAggregateOutputType> | number;
                };
            };
        };
        club_admin_profiles: {
            payload: Prisma.$club_admin_profilesPayload<ExtArgs>;
            fields: Prisma.club_admin_profilesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.club_admin_profilesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.club_admin_profilesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>;
                };
                findFirst: {
                    args: Prisma.club_admin_profilesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.club_admin_profilesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>;
                };
                findMany: {
                    args: Prisma.club_admin_profilesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>[];
                };
                create: {
                    args: Prisma.club_admin_profilesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>;
                };
                createMany: {
                    args: Prisma.club_admin_profilesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.club_admin_profilesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>[];
                };
                delete: {
                    args: Prisma.club_admin_profilesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>;
                };
                update: {
                    args: Prisma.club_admin_profilesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>;
                };
                deleteMany: {
                    args: Prisma.club_admin_profilesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.club_admin_profilesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.club_admin_profilesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>[];
                };
                upsert: {
                    args: Prisma.club_admin_profilesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_admin_profilesPayload>;
                };
                aggregate: {
                    args: Prisma.Club_admin_profilesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateClub_admin_profiles>;
                };
                groupBy: {
                    args: Prisma.club_admin_profilesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Club_admin_profilesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.club_admin_profilesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Club_admin_profilesCountAggregateOutputType> | number;
                };
            };
        };
        club_affiliations: {
            payload: Prisma.$club_affiliationsPayload<ExtArgs>;
            fields: Prisma.club_affiliationsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.club_affiliationsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.club_affiliationsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>;
                };
                findFirst: {
                    args: Prisma.club_affiliationsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.club_affiliationsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>;
                };
                findMany: {
                    args: Prisma.club_affiliationsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>[];
                };
                create: {
                    args: Prisma.club_affiliationsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>;
                };
                createMany: {
                    args: Prisma.club_affiliationsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.club_affiliationsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>[];
                };
                delete: {
                    args: Prisma.club_affiliationsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>;
                };
                update: {
                    args: Prisma.club_affiliationsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>;
                };
                deleteMany: {
                    args: Prisma.club_affiliationsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.club_affiliationsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.club_affiliationsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>[];
                };
                upsert: {
                    args: Prisma.club_affiliationsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$club_affiliationsPayload>;
                };
                aggregate: {
                    args: Prisma.Club_affiliationsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateClub_affiliations>;
                };
                groupBy: {
                    args: Prisma.club_affiliationsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Club_affiliationsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.club_affiliationsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Club_affiliationsCountAggregateOutputType> | number;
                };
            };
        };
        clubs: {
            payload: Prisma.$clubsPayload<ExtArgs>;
            fields: Prisma.clubsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.clubsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.clubsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>;
                };
                findFirst: {
                    args: Prisma.clubsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.clubsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>;
                };
                findMany: {
                    args: Prisma.clubsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>[];
                };
                create: {
                    args: Prisma.clubsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>;
                };
                createMany: {
                    args: Prisma.clubsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.clubsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>[];
                };
                delete: {
                    args: Prisma.clubsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>;
                };
                update: {
                    args: Prisma.clubsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>;
                };
                deleteMany: {
                    args: Prisma.clubsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.clubsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.clubsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>[];
                };
                upsert: {
                    args: Prisma.clubsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$clubsPayload>;
                };
                aggregate: {
                    args: Prisma.ClubsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateClubs>;
                };
                groupBy: {
                    args: Prisma.clubsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClubsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.clubsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClubsCountAggregateOutputType> | number;
                };
            };
        };
        coach_profiles: {
            payload: Prisma.$coach_profilesPayload<ExtArgs>;
            fields: Prisma.coach_profilesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.coach_profilesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.coach_profilesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>;
                };
                findFirst: {
                    args: Prisma.coach_profilesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.coach_profilesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>;
                };
                findMany: {
                    args: Prisma.coach_profilesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>[];
                };
                create: {
                    args: Prisma.coach_profilesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>;
                };
                createMany: {
                    args: Prisma.coach_profilesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.coach_profilesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>[];
                };
                delete: {
                    args: Prisma.coach_profilesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>;
                };
                update: {
                    args: Prisma.coach_profilesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>;
                };
                deleteMany: {
                    args: Prisma.coach_profilesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.coach_profilesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.coach_profilesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>[];
                };
                upsert: {
                    args: Prisma.coach_profilesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$coach_profilesPayload>;
                };
                aggregate: {
                    args: Prisma.Coach_profilesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCoach_profiles>;
                };
                groupBy: {
                    args: Prisma.coach_profilesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Coach_profilesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.coach_profilesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Coach_profilesCountAggregateOutputType> | number;
                };
            };
        };
        comments: {
            payload: Prisma.$commentsPayload<ExtArgs>;
            fields: Prisma.commentsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.commentsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.commentsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                findFirst: {
                    args: Prisma.commentsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.commentsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                findMany: {
                    args: Prisma.commentsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>[];
                };
                create: {
                    args: Prisma.commentsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                createMany: {
                    args: Prisma.commentsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.commentsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>[];
                };
                delete: {
                    args: Prisma.commentsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                update: {
                    args: Prisma.commentsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                deleteMany: {
                    args: Prisma.commentsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.commentsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.commentsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>[];
                };
                upsert: {
                    args: Prisma.commentsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$commentsPayload>;
                };
                aggregate: {
                    args: Prisma.CommentsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateComments>;
                };
                groupBy: {
                    args: Prisma.commentsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CommentsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.commentsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CommentsCountAggregateOutputType> | number;
                };
            };
        };
        conversations: {
            payload: Prisma.$conversationsPayload<ExtArgs>;
            fields: Prisma.conversationsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.conversationsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.conversationsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>;
                };
                findFirst: {
                    args: Prisma.conversationsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.conversationsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>;
                };
                findMany: {
                    args: Prisma.conversationsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>[];
                };
                create: {
                    args: Prisma.conversationsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>;
                };
                createMany: {
                    args: Prisma.conversationsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.conversationsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>[];
                };
                delete: {
                    args: Prisma.conversationsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>;
                };
                update: {
                    args: Prisma.conversationsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>;
                };
                deleteMany: {
                    args: Prisma.conversationsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.conversationsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.conversationsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>[];
                };
                upsert: {
                    args: Prisma.conversationsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$conversationsPayload>;
                };
                aggregate: {
                    args: Prisma.ConversationsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateConversations>;
                };
                groupBy: {
                    args: Prisma.conversationsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ConversationsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.conversationsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ConversationsCountAggregateOutputType> | number;
                };
            };
        };
        countries: {
            payload: Prisma.$countriesPayload<ExtArgs>;
            fields: Prisma.countriesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.countriesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.countriesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>;
                };
                findFirst: {
                    args: Prisma.countriesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.countriesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>;
                };
                findMany: {
                    args: Prisma.countriesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>[];
                };
                create: {
                    args: Prisma.countriesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>;
                };
                createMany: {
                    args: Prisma.countriesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.countriesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>[];
                };
                delete: {
                    args: Prisma.countriesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>;
                };
                update: {
                    args: Prisma.countriesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>;
                };
                deleteMany: {
                    args: Prisma.countriesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.countriesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.countriesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>[];
                };
                upsert: {
                    args: Prisma.countriesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$countriesPayload>;
                };
                aggregate: {
                    args: Prisma.CountriesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateCountries>;
                };
                groupBy: {
                    args: Prisma.countriesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CountriesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.countriesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.CountriesCountAggregateOutputType> | number;
                };
            };
        };
        follows: {
            payload: Prisma.$followsPayload<ExtArgs>;
            fields: Prisma.followsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.followsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.followsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>;
                };
                findFirst: {
                    args: Prisma.followsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.followsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>;
                };
                findMany: {
                    args: Prisma.followsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>[];
                };
                create: {
                    args: Prisma.followsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>;
                };
                createMany: {
                    args: Prisma.followsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.followsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>[];
                };
                delete: {
                    args: Prisma.followsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>;
                };
                update: {
                    args: Prisma.followsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>;
                };
                deleteMany: {
                    args: Prisma.followsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.followsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.followsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>[];
                };
                upsert: {
                    args: Prisma.followsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$followsPayload>;
                };
                aggregate: {
                    args: Prisma.FollowsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFollows>;
                };
                groupBy: {
                    args: Prisma.followsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FollowsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.followsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FollowsCountAggregateOutputType> | number;
                };
            };
        };
        leagues: {
            payload: Prisma.$leaguesPayload<ExtArgs>;
            fields: Prisma.leaguesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.leaguesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.leaguesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>;
                };
                findFirst: {
                    args: Prisma.leaguesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.leaguesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>;
                };
                findMany: {
                    args: Prisma.leaguesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>[];
                };
                create: {
                    args: Prisma.leaguesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>;
                };
                createMany: {
                    args: Prisma.leaguesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.leaguesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>[];
                };
                delete: {
                    args: Prisma.leaguesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>;
                };
                update: {
                    args: Prisma.leaguesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>;
                };
                deleteMany: {
                    args: Prisma.leaguesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.leaguesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.leaguesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>[];
                };
                upsert: {
                    args: Prisma.leaguesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$leaguesPayload>;
                };
                aggregate: {
                    args: Prisma.LeaguesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLeagues>;
                };
                groupBy: {
                    args: Prisma.leaguesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaguesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.leaguesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaguesCountAggregateOutputType> | number;
                };
            };
        };
        messages: {
            payload: Prisma.$messagesPayload<ExtArgs>;
            fields: Prisma.messagesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.messagesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.messagesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>;
                };
                findFirst: {
                    args: Prisma.messagesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.messagesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>;
                };
                findMany: {
                    args: Prisma.messagesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>[];
                };
                create: {
                    args: Prisma.messagesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>;
                };
                createMany: {
                    args: Prisma.messagesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.messagesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>[];
                };
                delete: {
                    args: Prisma.messagesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>;
                };
                update: {
                    args: Prisma.messagesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>;
                };
                deleteMany: {
                    args: Prisma.messagesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.messagesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.messagesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>[];
                };
                upsert: {
                    args: Prisma.messagesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$messagesPayload>;
                };
                aggregate: {
                    args: Prisma.MessagesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateMessages>;
                };
                groupBy: {
                    args: Prisma.messagesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MessagesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.messagesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.MessagesCountAggregateOutputType> | number;
                };
            };
        };
        notifications: {
            payload: Prisma.$notificationsPayload<ExtArgs>;
            fields: Prisma.notificationsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.notificationsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.notificationsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                findFirst: {
                    args: Prisma.notificationsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.notificationsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                findMany: {
                    args: Prisma.notificationsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>[];
                };
                create: {
                    args: Prisma.notificationsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                createMany: {
                    args: Prisma.notificationsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.notificationsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>[];
                };
                delete: {
                    args: Prisma.notificationsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                update: {
                    args: Prisma.notificationsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                deleteMany: {
                    args: Prisma.notificationsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.notificationsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.notificationsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>[];
                };
                upsert: {
                    args: Prisma.notificationsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$notificationsPayload>;
                };
                aggregate: {
                    args: Prisma.NotificationsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateNotifications>;
                };
                groupBy: {
                    args: Prisma.notificationsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.notificationsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.NotificationsCountAggregateOutputType> | number;
                };
            };
        };
        player_profiles: {
            payload: Prisma.$player_profilesPayload<ExtArgs>;
            fields: Prisma.player_profilesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.player_profilesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.player_profilesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>;
                };
                findFirst: {
                    args: Prisma.player_profilesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.player_profilesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>;
                };
                findMany: {
                    args: Prisma.player_profilesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>[];
                };
                create: {
                    args: Prisma.player_profilesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>;
                };
                createMany: {
                    args: Prisma.player_profilesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.player_profilesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>[];
                };
                delete: {
                    args: Prisma.player_profilesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>;
                };
                update: {
                    args: Prisma.player_profilesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>;
                };
                deleteMany: {
                    args: Prisma.player_profilesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.player_profilesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.player_profilesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>[];
                };
                upsert: {
                    args: Prisma.player_profilesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$player_profilesPayload>;
                };
                aggregate: {
                    args: Prisma.Player_profilesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePlayer_profiles>;
                };
                groupBy: {
                    args: Prisma.player_profilesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Player_profilesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.player_profilesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Player_profilesCountAggregateOutputType> | number;
                };
            };
        };
        post_likes: {
            payload: Prisma.$post_likesPayload<ExtArgs>;
            fields: Prisma.post_likesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.post_likesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.post_likesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>;
                };
                findFirst: {
                    args: Prisma.post_likesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.post_likesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>;
                };
                findMany: {
                    args: Prisma.post_likesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>[];
                };
                create: {
                    args: Prisma.post_likesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>;
                };
                createMany: {
                    args: Prisma.post_likesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.post_likesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>[];
                };
                delete: {
                    args: Prisma.post_likesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>;
                };
                update: {
                    args: Prisma.post_likesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>;
                };
                deleteMany: {
                    args: Prisma.post_likesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.post_likesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.post_likesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>[];
                };
                upsert: {
                    args: Prisma.post_likesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$post_likesPayload>;
                };
                aggregate: {
                    args: Prisma.Post_likesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePost_likes>;
                };
                groupBy: {
                    args: Prisma.post_likesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Post_likesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.post_likesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Post_likesCountAggregateOutputType> | number;
                };
            };
        };
        posts: {
            payload: Prisma.$postsPayload<ExtArgs>;
            fields: Prisma.postsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.postsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.postsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>;
                };
                findFirst: {
                    args: Prisma.postsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.postsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>;
                };
                findMany: {
                    args: Prisma.postsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>[];
                };
                create: {
                    args: Prisma.postsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>;
                };
                createMany: {
                    args: Prisma.postsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.postsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>[];
                };
                delete: {
                    args: Prisma.postsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>;
                };
                update: {
                    args: Prisma.postsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>;
                };
                deleteMany: {
                    args: Prisma.postsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.postsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.postsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>[];
                };
                upsert: {
                    args: Prisma.postsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$postsPayload>;
                };
                aggregate: {
                    args: Prisma.PostsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePosts>;
                };
                groupBy: {
                    args: Prisma.postsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PostsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.postsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PostsCountAggregateOutputType> | number;
                };
            };
        };
        saved_posts: {
            payload: Prisma.$saved_postsPayload<ExtArgs>;
            fields: Prisma.saved_postsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.saved_postsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.saved_postsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>;
                };
                findFirst: {
                    args: Prisma.saved_postsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.saved_postsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>;
                };
                findMany: {
                    args: Prisma.saved_postsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>[];
                };
                create: {
                    args: Prisma.saved_postsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>;
                };
                createMany: {
                    args: Prisma.saved_postsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.saved_postsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>[];
                };
                delete: {
                    args: Prisma.saved_postsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>;
                };
                update: {
                    args: Prisma.saved_postsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>;
                };
                deleteMany: {
                    args: Prisma.saved_postsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.saved_postsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.saved_postsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>[];
                };
                upsert: {
                    args: Prisma.saved_postsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$saved_postsPayload>;
                };
                aggregate: {
                    args: Prisma.Saved_postsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSaved_posts>;
                };
                groupBy: {
                    args: Prisma.saved_postsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Saved_postsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.saved_postsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Saved_postsCountAggregateOutputType> | number;
                };
            };
        };
        scout_profiles: {
            payload: Prisma.$scout_profilesPayload<ExtArgs>;
            fields: Prisma.scout_profilesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.scout_profilesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.scout_profilesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>;
                };
                findFirst: {
                    args: Prisma.scout_profilesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.scout_profilesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>;
                };
                findMany: {
                    args: Prisma.scout_profilesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>[];
                };
                create: {
                    args: Prisma.scout_profilesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>;
                };
                createMany: {
                    args: Prisma.scout_profilesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.scout_profilesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>[];
                };
                delete: {
                    args: Prisma.scout_profilesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>;
                };
                update: {
                    args: Prisma.scout_profilesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>;
                };
                deleteMany: {
                    args: Prisma.scout_profilesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.scout_profilesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.scout_profilesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>[];
                };
                upsert: {
                    args: Prisma.scout_profilesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$scout_profilesPayload>;
                };
                aggregate: {
                    args: Prisma.Scout_profilesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateScout_profiles>;
                };
                groupBy: {
                    args: Prisma.scout_profilesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Scout_profilesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.scout_profilesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Scout_profilesCountAggregateOutputType> | number;
                };
            };
        };
        therapist_profiles: {
            payload: Prisma.$therapist_profilesPayload<ExtArgs>;
            fields: Prisma.therapist_profilesFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.therapist_profilesFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.therapist_profilesFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>;
                };
                findFirst: {
                    args: Prisma.therapist_profilesFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.therapist_profilesFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>;
                };
                findMany: {
                    args: Prisma.therapist_profilesFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>[];
                };
                create: {
                    args: Prisma.therapist_profilesCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>;
                };
                createMany: {
                    args: Prisma.therapist_profilesCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.therapist_profilesCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>[];
                };
                delete: {
                    args: Prisma.therapist_profilesDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>;
                };
                update: {
                    args: Prisma.therapist_profilesUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>;
                };
                deleteMany: {
                    args: Prisma.therapist_profilesDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.therapist_profilesUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.therapist_profilesUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>[];
                };
                upsert: {
                    args: Prisma.therapist_profilesUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$therapist_profilesPayload>;
                };
                aggregate: {
                    args: Prisma.Therapist_profilesAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTherapist_profiles>;
                };
                groupBy: {
                    args: Prisma.therapist_profilesGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Therapist_profilesGroupByOutputType>[];
                };
                count: {
                    args: Prisma.therapist_profilesCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.Therapist_profilesCountAggregateOutputType> | number;
                };
            };
        };
        users: {
            payload: Prisma.$usersPayload<ExtArgs>;
            fields: Prisma.usersFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.usersFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.usersFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                findFirst: {
                    args: Prisma.usersFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.usersFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                findMany: {
                    args: Prisma.usersFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>[];
                };
                create: {
                    args: Prisma.usersCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                createMany: {
                    args: Prisma.usersCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.usersCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>[];
                };
                delete: {
                    args: Prisma.usersDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                update: {
                    args: Prisma.usersUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                deleteMany: {
                    args: Prisma.usersDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.usersUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.usersUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>[];
                };
                upsert: {
                    args: Prisma.usersUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$usersPayload>;
                };
                aggregate: {
                    args: Prisma.UsersAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUsers>;
                };
                groupBy: {
                    args: Prisma.usersGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsersGroupByOutputType>[];
                };
                count: {
                    args: Prisma.usersCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UsersCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const Analyst_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly analyst_type: "analyst_type";
    readonly portfolio_link: "portfolio_link";
};
export type Analyst_profilesScalarFieldEnum = (typeof Analyst_profilesScalarFieldEnum)[keyof typeof Analyst_profilesScalarFieldEnum];
export declare const CertificationsScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly title: "title";
    readonly image_url: "image_url";
    readonly issued_by: "issued_by";
    readonly issued_date: "issued_date";
    readonly created_at: "created_at";
};
export type CertificationsScalarFieldEnum = (typeof CertificationsScalarFieldEnum)[keyof typeof CertificationsScalarFieldEnum];
export declare const CitiesScalarFieldEnum: {
    readonly id: "id";
    readonly country_id: "country_id";
    readonly name: "name";
};
export type CitiesScalarFieldEnum = (typeof CitiesScalarFieldEnum)[keyof typeof CitiesScalarFieldEnum];
export declare const Club_admin_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly club_id: "club_id";
    readonly position_title: "position_title";
};
export type Club_admin_profilesScalarFieldEnum = (typeof Club_admin_profilesScalarFieldEnum)[keyof typeof Club_admin_profilesScalarFieldEnum];
export declare const Club_affiliationsScalarFieldEnum: {
    readonly id: "id";
    readonly user_id: "user_id";
    readonly club_id: "club_id";
    readonly role_title: "role_title";
    readonly start_date: "start_date";
    readonly end_date: "end_date";
};
export type Club_affiliationsScalarFieldEnum = (typeof Club_affiliationsScalarFieldEnum)[keyof typeof Club_affiliationsScalarFieldEnum];
export declare const ClubsScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly league_id: "league_id";
    readonly country_id: "country_id";
    readonly contact_info: "contact_info";
    readonly created_at: "created_at";
};
export type ClubsScalarFieldEnum = (typeof ClubsScalarFieldEnum)[keyof typeof ClubsScalarFieldEnum];
export declare const Coach_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly coach_type: "coach_type";
    readonly portfolio_link: "portfolio_link";
};
export type Coach_profilesScalarFieldEnum = (typeof Coach_profilesScalarFieldEnum)[keyof typeof Coach_profilesScalarFieldEnum];
export declare const CommentsScalarFieldEnum: {
    readonly id: "id";
    readonly post_id: "post_id";
    readonly author_id: "author_id";
    readonly content: "content";
    readonly created_at: "created_at";
};
export type CommentsScalarFieldEnum = (typeof CommentsScalarFieldEnum)[keyof typeof CommentsScalarFieldEnum];
export declare const ConversationsScalarFieldEnum: {
    readonly id: "id";
    readonly user_a_id: "user_a_id";
    readonly user_b_id: "user_b_id";
    readonly last_message_at: "last_message_at";
    readonly created_at: "created_at";
};
export type ConversationsScalarFieldEnum = (typeof ConversationsScalarFieldEnum)[keyof typeof ConversationsScalarFieldEnum];
export declare const CountriesScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
};
export type CountriesScalarFieldEnum = (typeof CountriesScalarFieldEnum)[keyof typeof CountriesScalarFieldEnum];
export declare const FollowsScalarFieldEnum: {
    readonly follower_id: "follower_id";
    readonly following_id: "following_id";
    readonly created_at: "created_at";
};
export type FollowsScalarFieldEnum = (typeof FollowsScalarFieldEnum)[keyof typeof FollowsScalarFieldEnum];
export declare const LeaguesScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly country_id: "country_id";
    readonly level: "level";
};
export type LeaguesScalarFieldEnum = (typeof LeaguesScalarFieldEnum)[keyof typeof LeaguesScalarFieldEnum];
export declare const MessagesScalarFieldEnum: {
    readonly id: "id";
    readonly conversation_id: "conversation_id";
    readonly sender_id: "sender_id";
    readonly content: "content";
    readonly created_at: "created_at";
    readonly read_at: "read_at";
};
export type MessagesScalarFieldEnum = (typeof MessagesScalarFieldEnum)[keyof typeof MessagesScalarFieldEnum];
export declare const NotificationsScalarFieldEnum: {
    readonly id: "id";
    readonly recipient_id: "recipient_id";
    readonly actor_id: "actor_id";
    readonly type: "type";
    readonly entity_type: "entity_type";
    readonly entity_id: "entity_id";
    readonly is_read: "is_read";
    readonly created_at: "created_at";
};
export type NotificationsScalarFieldEnum = (typeof NotificationsScalarFieldEnum)[keyof typeof NotificationsScalarFieldEnum];
export declare const Player_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly date_of_birth: "date_of_birth";
    readonly height_cm: "height_cm";
    readonly weight_kg: "weight_kg";
    readonly primary_position: "primary_position";
    readonly secondary_position: "secondary_position";
    readonly preferred_foot: "preferred_foot";
    readonly league_level: "league_level";
    readonly portfolio_link: "portfolio_link";
};
export type Player_profilesScalarFieldEnum = (typeof Player_profilesScalarFieldEnum)[keyof typeof Player_profilesScalarFieldEnum];
export declare const Post_likesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly post_id: "post_id";
    readonly created_at: "created_at";
};
export type Post_likesScalarFieldEnum = (typeof Post_likesScalarFieldEnum)[keyof typeof Post_likesScalarFieldEnum];
export declare const PostsScalarFieldEnum: {
    readonly id: "id";
    readonly author_id: "author_id";
    readonly content_text: "content_text";
    readonly image_url: "image_url";
    readonly created_at: "created_at";
};
export type PostsScalarFieldEnum = (typeof PostsScalarFieldEnum)[keyof typeof PostsScalarFieldEnum];
export declare const Saved_postsScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly post_id: "post_id";
    readonly created_at: "created_at";
};
export type Saved_postsScalarFieldEnum = (typeof Saved_postsScalarFieldEnum)[keyof typeof Saved_postsScalarFieldEnum];
export declare const Scout_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly scout_type: "scout_type";
    readonly players_recommended: "players_recommended";
    readonly portfolio_link: "portfolio_link";
};
export type Scout_profilesScalarFieldEnum = (typeof Scout_profilesScalarFieldEnum)[keyof typeof Scout_profilesScalarFieldEnum];
export declare const Therapist_profilesScalarFieldEnum: {
    readonly user_id: "user_id";
    readonly specialization: "specialization";
    readonly portfolio_link: "portfolio_link";
};
export type Therapist_profilesScalarFieldEnum = (typeof Therapist_profilesScalarFieldEnum)[keyof typeof Therapist_profilesScalarFieldEnum];
export declare const UsersScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly password_hash: "password_hash";
    readonly role: "role";
    readonly full_name: "full_name";
    readonly avatar_url: "avatar_url";
    readonly bio: "bio";
    readonly city_id: "city_id";
    readonly created_at: "created_at";
    readonly updated_at: "updated_at";
};
export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type Enumanalyst_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'analyst_type'>;
export type ListEnumanalyst_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'analyst_type[]'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type Enumcoach_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'coach_type'>;
export type ListEnumcoach_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'coach_type[]'>;
export type Enumnotification_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'notification_type'>;
export type ListEnumnotification_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'notification_type[]'>;
export type Enumnotification_entity_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'notification_entity_type'>;
export type ListEnumnotification_entity_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'notification_entity_type[]'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type Enumplaying_positionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'playing_position'>;
export type ListEnumplaying_positionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'playing_position[]'>;
export type Enumscout_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'scout_type'>;
export type ListEnumscout_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'scout_type[]'>;
export type Enumuser_roleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'user_role'>;
export type ListEnumuser_roleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'user_role[]'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    analyst_profiles?: Prisma.analyst_profilesOmit;
    certifications?: Prisma.certificationsOmit;
    cities?: Prisma.citiesOmit;
    club_admin_profiles?: Prisma.club_admin_profilesOmit;
    club_affiliations?: Prisma.club_affiliationsOmit;
    clubs?: Prisma.clubsOmit;
    coach_profiles?: Prisma.coach_profilesOmit;
    comments?: Prisma.commentsOmit;
    conversations?: Prisma.conversationsOmit;
    countries?: Prisma.countriesOmit;
    follows?: Prisma.followsOmit;
    leagues?: Prisma.leaguesOmit;
    messages?: Prisma.messagesOmit;
    notifications?: Prisma.notificationsOmit;
    player_profiles?: Prisma.player_profilesOmit;
    post_likes?: Prisma.post_likesOmit;
    posts?: Prisma.postsOmit;
    saved_posts?: Prisma.saved_postsOmit;
    scout_profiles?: Prisma.scout_profilesOmit;
    therapist_profiles?: Prisma.therapist_profilesOmit;
    users?: Prisma.usersOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
