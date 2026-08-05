import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type countriesModel = runtime.Types.Result.DefaultSelection<Prisma.$countriesPayload>;
export type AggregateCountries = {
    _count: CountriesCountAggregateOutputType | null;
    _avg: CountriesAvgAggregateOutputType | null;
    _sum: CountriesSumAggregateOutputType | null;
    _min: CountriesMinAggregateOutputType | null;
    _max: CountriesMaxAggregateOutputType | null;
};
export type CountriesAvgAggregateOutputType = {
    id: number | null;
};
export type CountriesSumAggregateOutputType = {
    id: number | null;
};
export type CountriesMinAggregateOutputType = {
    id: number | null;
    code: string | null;
    name: string | null;
};
export type CountriesMaxAggregateOutputType = {
    id: number | null;
    code: string | null;
    name: string | null;
};
export type CountriesCountAggregateOutputType = {
    id: number;
    code: number;
    name: number;
    _all: number;
};
export type CountriesAvgAggregateInputType = {
    id?: true;
};
export type CountriesSumAggregateInputType = {
    id?: true;
};
export type CountriesMinAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
};
export type CountriesMaxAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
};
export type CountriesCountAggregateInputType = {
    id?: true;
    code?: true;
    name?: true;
    _all?: true;
};
export type CountriesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.countriesWhereInput;
    orderBy?: Prisma.countriesOrderByWithRelationInput | Prisma.countriesOrderByWithRelationInput[];
    cursor?: Prisma.countriesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CountriesCountAggregateInputType;
    _avg?: CountriesAvgAggregateInputType;
    _sum?: CountriesSumAggregateInputType;
    _min?: CountriesMinAggregateInputType;
    _max?: CountriesMaxAggregateInputType;
};
export type GetCountriesAggregateType<T extends CountriesAggregateArgs> = {
    [P in keyof T & keyof AggregateCountries]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCountries[P]> : Prisma.GetScalarType<T[P], AggregateCountries[P]>;
};
export type countriesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.countriesWhereInput;
    orderBy?: Prisma.countriesOrderByWithAggregationInput | Prisma.countriesOrderByWithAggregationInput[];
    by: Prisma.CountriesScalarFieldEnum[] | Prisma.CountriesScalarFieldEnum;
    having?: Prisma.countriesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CountriesCountAggregateInputType | true;
    _avg?: CountriesAvgAggregateInputType;
    _sum?: CountriesSumAggregateInputType;
    _min?: CountriesMinAggregateInputType;
    _max?: CountriesMaxAggregateInputType;
};
export type CountriesGroupByOutputType = {
    id: number;
    code: string;
    name: string;
    _count: CountriesCountAggregateOutputType | null;
    _avg: CountriesAvgAggregateOutputType | null;
    _sum: CountriesSumAggregateOutputType | null;
    _min: CountriesMinAggregateOutputType | null;
    _max: CountriesMaxAggregateOutputType | null;
};
export type GetCountriesGroupByPayload<T extends countriesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CountriesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CountriesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CountriesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CountriesGroupByOutputType[P]>;
}>>;
export type countriesWhereInput = {
    AND?: Prisma.countriesWhereInput | Prisma.countriesWhereInput[];
    OR?: Prisma.countriesWhereInput[];
    NOT?: Prisma.countriesWhereInput | Prisma.countriesWhereInput[];
    id?: Prisma.IntFilter<"countries"> | number;
    code?: Prisma.StringFilter<"countries"> | string;
    name?: Prisma.StringFilter<"countries"> | string;
    cities?: Prisma.CitiesListRelationFilter;
    clubs?: Prisma.ClubsListRelationFilter;
    leagues?: Prisma.LeaguesListRelationFilter;
};
export type countriesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    cities?: Prisma.citiesOrderByRelationAggregateInput;
    clubs?: Prisma.clubsOrderByRelationAggregateInput;
    leagues?: Prisma.leaguesOrderByRelationAggregateInput;
};
export type countriesWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    code?: string;
    AND?: Prisma.countriesWhereInput | Prisma.countriesWhereInput[];
    OR?: Prisma.countriesWhereInput[];
    NOT?: Prisma.countriesWhereInput | Prisma.countriesWhereInput[];
    name?: Prisma.StringFilter<"countries"> | string;
    cities?: Prisma.CitiesListRelationFilter;
    clubs?: Prisma.ClubsListRelationFilter;
    leagues?: Prisma.LeaguesListRelationFilter;
}, "id" | "code">;
export type countriesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.countriesCountOrderByAggregateInput;
    _avg?: Prisma.countriesAvgOrderByAggregateInput;
    _max?: Prisma.countriesMaxOrderByAggregateInput;
    _min?: Prisma.countriesMinOrderByAggregateInput;
    _sum?: Prisma.countriesSumOrderByAggregateInput;
};
export type countriesScalarWhereWithAggregatesInput = {
    AND?: Prisma.countriesScalarWhereWithAggregatesInput | Prisma.countriesScalarWhereWithAggregatesInput[];
    OR?: Prisma.countriesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.countriesScalarWhereWithAggregatesInput | Prisma.countriesScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"countries"> | number;
    code?: Prisma.StringWithAggregatesFilter<"countries"> | string;
    name?: Prisma.StringWithAggregatesFilter<"countries"> | string;
};
export type countriesCreateInput = {
    id: number;
    code: string;
    name: string;
    cities?: Prisma.citiesCreateNestedManyWithoutCountriesInput;
    clubs?: Prisma.clubsCreateNestedManyWithoutCountriesInput;
    leagues?: Prisma.leaguesCreateNestedManyWithoutCountriesInput;
};
export type countriesUncheckedCreateInput = {
    id: number;
    code: string;
    name: string;
    cities?: Prisma.citiesUncheckedCreateNestedManyWithoutCountriesInput;
    clubs?: Prisma.clubsUncheckedCreateNestedManyWithoutCountriesInput;
    leagues?: Prisma.leaguesUncheckedCreateNestedManyWithoutCountriesInput;
};
export type countriesUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    cities?: Prisma.citiesUpdateManyWithoutCountriesNestedInput;
    clubs?: Prisma.clubsUpdateManyWithoutCountriesNestedInput;
    leagues?: Prisma.leaguesUpdateManyWithoutCountriesNestedInput;
};
export type countriesUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    cities?: Prisma.citiesUncheckedUpdateManyWithoutCountriesNestedInput;
    clubs?: Prisma.clubsUncheckedUpdateManyWithoutCountriesNestedInput;
    leagues?: Prisma.leaguesUncheckedUpdateManyWithoutCountriesNestedInput;
};
export type countriesCreateManyInput = {
    id: number;
    code: string;
    name: string;
};
export type countriesUpdateManyMutationInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type countriesUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CountriesScalarRelationFilter = {
    is?: Prisma.countriesWhereInput;
    isNot?: Prisma.countriesWhereInput;
};
export type countriesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type countriesAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type countriesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type countriesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type countriesSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type countriesCreateNestedOneWithoutCitiesInput = {
    create?: Prisma.XOR<Prisma.countriesCreateWithoutCitiesInput, Prisma.countriesUncheckedCreateWithoutCitiesInput>;
    connectOrCreate?: Prisma.countriesCreateOrConnectWithoutCitiesInput;
    connect?: Prisma.countriesWhereUniqueInput;
};
export type countriesUpdateOneRequiredWithoutCitiesNestedInput = {
    create?: Prisma.XOR<Prisma.countriesCreateWithoutCitiesInput, Prisma.countriesUncheckedCreateWithoutCitiesInput>;
    connectOrCreate?: Prisma.countriesCreateOrConnectWithoutCitiesInput;
    upsert?: Prisma.countriesUpsertWithoutCitiesInput;
    connect?: Prisma.countriesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.countriesUpdateToOneWithWhereWithoutCitiesInput, Prisma.countriesUpdateWithoutCitiesInput>, Prisma.countriesUncheckedUpdateWithoutCitiesInput>;
};
export type countriesCreateNestedOneWithoutClubsInput = {
    create?: Prisma.XOR<Prisma.countriesCreateWithoutClubsInput, Prisma.countriesUncheckedCreateWithoutClubsInput>;
    connectOrCreate?: Prisma.countriesCreateOrConnectWithoutClubsInput;
    connect?: Prisma.countriesWhereUniqueInput;
};
export type countriesUpdateOneRequiredWithoutClubsNestedInput = {
    create?: Prisma.XOR<Prisma.countriesCreateWithoutClubsInput, Prisma.countriesUncheckedCreateWithoutClubsInput>;
    connectOrCreate?: Prisma.countriesCreateOrConnectWithoutClubsInput;
    upsert?: Prisma.countriesUpsertWithoutClubsInput;
    connect?: Prisma.countriesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.countriesUpdateToOneWithWhereWithoutClubsInput, Prisma.countriesUpdateWithoutClubsInput>, Prisma.countriesUncheckedUpdateWithoutClubsInput>;
};
export type countriesCreateNestedOneWithoutLeaguesInput = {
    create?: Prisma.XOR<Prisma.countriesCreateWithoutLeaguesInput, Prisma.countriesUncheckedCreateWithoutLeaguesInput>;
    connectOrCreate?: Prisma.countriesCreateOrConnectWithoutLeaguesInput;
    connect?: Prisma.countriesWhereUniqueInput;
};
export type countriesUpdateOneRequiredWithoutLeaguesNestedInput = {
    create?: Prisma.XOR<Prisma.countriesCreateWithoutLeaguesInput, Prisma.countriesUncheckedCreateWithoutLeaguesInput>;
    connectOrCreate?: Prisma.countriesCreateOrConnectWithoutLeaguesInput;
    upsert?: Prisma.countriesUpsertWithoutLeaguesInput;
    connect?: Prisma.countriesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.countriesUpdateToOneWithWhereWithoutLeaguesInput, Prisma.countriesUpdateWithoutLeaguesInput>, Prisma.countriesUncheckedUpdateWithoutLeaguesInput>;
};
export type countriesCreateWithoutCitiesInput = {
    id: number;
    code: string;
    name: string;
    clubs?: Prisma.clubsCreateNestedManyWithoutCountriesInput;
    leagues?: Prisma.leaguesCreateNestedManyWithoutCountriesInput;
};
export type countriesUncheckedCreateWithoutCitiesInput = {
    id: number;
    code: string;
    name: string;
    clubs?: Prisma.clubsUncheckedCreateNestedManyWithoutCountriesInput;
    leagues?: Prisma.leaguesUncheckedCreateNestedManyWithoutCountriesInput;
};
export type countriesCreateOrConnectWithoutCitiesInput = {
    where: Prisma.countriesWhereUniqueInput;
    create: Prisma.XOR<Prisma.countriesCreateWithoutCitiesInput, Prisma.countriesUncheckedCreateWithoutCitiesInput>;
};
export type countriesUpsertWithoutCitiesInput = {
    update: Prisma.XOR<Prisma.countriesUpdateWithoutCitiesInput, Prisma.countriesUncheckedUpdateWithoutCitiesInput>;
    create: Prisma.XOR<Prisma.countriesCreateWithoutCitiesInput, Prisma.countriesUncheckedCreateWithoutCitiesInput>;
    where?: Prisma.countriesWhereInput;
};
export type countriesUpdateToOneWithWhereWithoutCitiesInput = {
    where?: Prisma.countriesWhereInput;
    data: Prisma.XOR<Prisma.countriesUpdateWithoutCitiesInput, Prisma.countriesUncheckedUpdateWithoutCitiesInput>;
};
export type countriesUpdateWithoutCitiesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    clubs?: Prisma.clubsUpdateManyWithoutCountriesNestedInput;
    leagues?: Prisma.leaguesUpdateManyWithoutCountriesNestedInput;
};
export type countriesUncheckedUpdateWithoutCitiesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    clubs?: Prisma.clubsUncheckedUpdateManyWithoutCountriesNestedInput;
    leagues?: Prisma.leaguesUncheckedUpdateManyWithoutCountriesNestedInput;
};
export type countriesCreateWithoutClubsInput = {
    id: number;
    code: string;
    name: string;
    cities?: Prisma.citiesCreateNestedManyWithoutCountriesInput;
    leagues?: Prisma.leaguesCreateNestedManyWithoutCountriesInput;
};
export type countriesUncheckedCreateWithoutClubsInput = {
    id: number;
    code: string;
    name: string;
    cities?: Prisma.citiesUncheckedCreateNestedManyWithoutCountriesInput;
    leagues?: Prisma.leaguesUncheckedCreateNestedManyWithoutCountriesInput;
};
export type countriesCreateOrConnectWithoutClubsInput = {
    where: Prisma.countriesWhereUniqueInput;
    create: Prisma.XOR<Prisma.countriesCreateWithoutClubsInput, Prisma.countriesUncheckedCreateWithoutClubsInput>;
};
export type countriesUpsertWithoutClubsInput = {
    update: Prisma.XOR<Prisma.countriesUpdateWithoutClubsInput, Prisma.countriesUncheckedUpdateWithoutClubsInput>;
    create: Prisma.XOR<Prisma.countriesCreateWithoutClubsInput, Prisma.countriesUncheckedCreateWithoutClubsInput>;
    where?: Prisma.countriesWhereInput;
};
export type countriesUpdateToOneWithWhereWithoutClubsInput = {
    where?: Prisma.countriesWhereInput;
    data: Prisma.XOR<Prisma.countriesUpdateWithoutClubsInput, Prisma.countriesUncheckedUpdateWithoutClubsInput>;
};
export type countriesUpdateWithoutClubsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    cities?: Prisma.citiesUpdateManyWithoutCountriesNestedInput;
    leagues?: Prisma.leaguesUpdateManyWithoutCountriesNestedInput;
};
export type countriesUncheckedUpdateWithoutClubsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    cities?: Prisma.citiesUncheckedUpdateManyWithoutCountriesNestedInput;
    leagues?: Prisma.leaguesUncheckedUpdateManyWithoutCountriesNestedInput;
};
export type countriesCreateWithoutLeaguesInput = {
    id: number;
    code: string;
    name: string;
    cities?: Prisma.citiesCreateNestedManyWithoutCountriesInput;
    clubs?: Prisma.clubsCreateNestedManyWithoutCountriesInput;
};
export type countriesUncheckedCreateWithoutLeaguesInput = {
    id: number;
    code: string;
    name: string;
    cities?: Prisma.citiesUncheckedCreateNestedManyWithoutCountriesInput;
    clubs?: Prisma.clubsUncheckedCreateNestedManyWithoutCountriesInput;
};
export type countriesCreateOrConnectWithoutLeaguesInput = {
    where: Prisma.countriesWhereUniqueInput;
    create: Prisma.XOR<Prisma.countriesCreateWithoutLeaguesInput, Prisma.countriesUncheckedCreateWithoutLeaguesInput>;
};
export type countriesUpsertWithoutLeaguesInput = {
    update: Prisma.XOR<Prisma.countriesUpdateWithoutLeaguesInput, Prisma.countriesUncheckedUpdateWithoutLeaguesInput>;
    create: Prisma.XOR<Prisma.countriesCreateWithoutLeaguesInput, Prisma.countriesUncheckedCreateWithoutLeaguesInput>;
    where?: Prisma.countriesWhereInput;
};
export type countriesUpdateToOneWithWhereWithoutLeaguesInput = {
    where?: Prisma.countriesWhereInput;
    data: Prisma.XOR<Prisma.countriesUpdateWithoutLeaguesInput, Prisma.countriesUncheckedUpdateWithoutLeaguesInput>;
};
export type countriesUpdateWithoutLeaguesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    cities?: Prisma.citiesUpdateManyWithoutCountriesNestedInput;
    clubs?: Prisma.clubsUpdateManyWithoutCountriesNestedInput;
};
export type countriesUncheckedUpdateWithoutLeaguesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    cities?: Prisma.citiesUncheckedUpdateManyWithoutCountriesNestedInput;
    clubs?: Prisma.clubsUncheckedUpdateManyWithoutCountriesNestedInput;
};
export type CountriesCountOutputType = {
    cities: number;
    clubs: number;
    leagues: number;
};
export type CountriesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cities?: boolean | CountriesCountOutputTypeCountCitiesArgs;
    clubs?: boolean | CountriesCountOutputTypeCountClubsArgs;
    leagues?: boolean | CountriesCountOutputTypeCountLeaguesArgs;
};
export type CountriesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CountriesCountOutputTypeSelect<ExtArgs> | null;
};
export type CountriesCountOutputTypeCountCitiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.citiesWhereInput;
};
export type CountriesCountOutputTypeCountClubsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.clubsWhereInput;
};
export type CountriesCountOutputTypeCountLeaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.leaguesWhereInput;
};
export type countriesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
    cities?: boolean | Prisma.countries$citiesArgs<ExtArgs>;
    clubs?: boolean | Prisma.countries$clubsArgs<ExtArgs>;
    leagues?: boolean | Prisma.countries$leaguesArgs<ExtArgs>;
    _count?: boolean | Prisma.CountriesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["countries"]>;
export type countriesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
}, ExtArgs["result"]["countries"]>;
export type countriesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    code?: boolean;
    name?: boolean;
}, ExtArgs["result"]["countries"]>;
export type countriesSelectScalar = {
    id?: boolean;
    code?: boolean;
    name?: boolean;
};
export type countriesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "code" | "name", ExtArgs["result"]["countries"]>;
export type countriesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    cities?: boolean | Prisma.countries$citiesArgs<ExtArgs>;
    clubs?: boolean | Prisma.countries$clubsArgs<ExtArgs>;
    leagues?: boolean | Prisma.countries$leaguesArgs<ExtArgs>;
    _count?: boolean | Prisma.CountriesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type countriesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type countriesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $countriesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "countries";
    objects: {
        cities: Prisma.$citiesPayload<ExtArgs>[];
        clubs: Prisma.$clubsPayload<ExtArgs>[];
        leagues: Prisma.$leaguesPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        code: string;
        name: string;
    }, ExtArgs["result"]["countries"]>;
    composites: {};
};
export type countriesGetPayload<S extends boolean | null | undefined | countriesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$countriesPayload, S>;
export type countriesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<countriesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CountriesCountAggregateInputType | true;
};
export interface countriesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['countries'];
        meta: {
            name: 'countries';
        };
    };
    findUnique<T extends countriesFindUniqueArgs>(args: Prisma.SelectSubset<T, countriesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends countriesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, countriesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends countriesFindFirstArgs>(args?: Prisma.SelectSubset<T, countriesFindFirstArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends countriesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, countriesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends countriesFindManyArgs>(args?: Prisma.SelectSubset<T, countriesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends countriesCreateArgs>(args: Prisma.SelectSubset<T, countriesCreateArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends countriesCreateManyArgs>(args?: Prisma.SelectSubset<T, countriesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends countriesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, countriesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends countriesDeleteArgs>(args: Prisma.SelectSubset<T, countriesDeleteArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends countriesUpdateArgs>(args: Prisma.SelectSubset<T, countriesUpdateArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends countriesDeleteManyArgs>(args?: Prisma.SelectSubset<T, countriesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends countriesUpdateManyArgs>(args: Prisma.SelectSubset<T, countriesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends countriesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, countriesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends countriesUpsertArgs>(args: Prisma.SelectSubset<T, countriesUpsertArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends countriesCountArgs>(args?: Prisma.Subset<T, countriesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CountriesCountAggregateOutputType> : number>;
    aggregate<T extends CountriesAggregateArgs>(args: Prisma.Subset<T, CountriesAggregateArgs>): Prisma.PrismaPromise<GetCountriesAggregateType<T>>;
    groupBy<T extends countriesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: countriesGroupByArgs['orderBy'];
    } : {
        orderBy?: countriesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, countriesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCountriesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: countriesFieldRefs;
}
export interface Prisma__countriesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    cities<T extends Prisma.countries$citiesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.countries$citiesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    clubs<T extends Prisma.countries$clubsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.countries$clubsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    leagues<T extends Prisma.countries$leaguesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.countries$leaguesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface countriesFieldRefs {
    readonly id: Prisma.FieldRef<"countries", 'Int'>;
    readonly code: Prisma.FieldRef<"countries", 'String'>;
    readonly name: Prisma.FieldRef<"countries", 'String'>;
}
export type countriesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    where: Prisma.countriesWhereUniqueInput;
};
export type countriesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    where: Prisma.countriesWhereUniqueInput;
};
export type countriesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    where?: Prisma.countriesWhereInput;
    orderBy?: Prisma.countriesOrderByWithRelationInput | Prisma.countriesOrderByWithRelationInput[];
    cursor?: Prisma.countriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CountriesScalarFieldEnum | Prisma.CountriesScalarFieldEnum[];
};
export type countriesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    where?: Prisma.countriesWhereInput;
    orderBy?: Prisma.countriesOrderByWithRelationInput | Prisma.countriesOrderByWithRelationInput[];
    cursor?: Prisma.countriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CountriesScalarFieldEnum | Prisma.CountriesScalarFieldEnum[];
};
export type countriesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    where?: Prisma.countriesWhereInput;
    orderBy?: Prisma.countriesOrderByWithRelationInput | Prisma.countriesOrderByWithRelationInput[];
    cursor?: Prisma.countriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CountriesScalarFieldEnum | Prisma.CountriesScalarFieldEnum[];
};
export type countriesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.countriesCreateInput, Prisma.countriesUncheckedCreateInput>;
};
export type countriesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.countriesCreateManyInput | Prisma.countriesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type countriesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    data: Prisma.countriesCreateManyInput | Prisma.countriesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type countriesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.countriesUpdateInput, Prisma.countriesUncheckedUpdateInput>;
    where: Prisma.countriesWhereUniqueInput;
};
export type countriesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.countriesUpdateManyMutationInput, Prisma.countriesUncheckedUpdateManyInput>;
    where?: Prisma.countriesWhereInput;
    limit?: number;
};
export type countriesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.countriesUpdateManyMutationInput, Prisma.countriesUncheckedUpdateManyInput>;
    where?: Prisma.countriesWhereInput;
    limit?: number;
};
export type countriesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    where: Prisma.countriesWhereUniqueInput;
    create: Prisma.XOR<Prisma.countriesCreateInput, Prisma.countriesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.countriesUpdateInput, Prisma.countriesUncheckedUpdateInput>;
};
export type countriesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
    where: Prisma.countriesWhereUniqueInput;
};
export type countriesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.countriesWhereInput;
    limit?: number;
};
export type countries$citiesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    where?: Prisma.citiesWhereInput;
    orderBy?: Prisma.citiesOrderByWithRelationInput | Prisma.citiesOrderByWithRelationInput[];
    cursor?: Prisma.citiesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CitiesScalarFieldEnum | Prisma.CitiesScalarFieldEnum[];
};
export type countries$clubsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    where?: Prisma.clubsWhereInput;
    orderBy?: Prisma.clubsOrderByWithRelationInput | Prisma.clubsOrderByWithRelationInput[];
    cursor?: Prisma.clubsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClubsScalarFieldEnum | Prisma.ClubsScalarFieldEnum[];
};
export type countries$leaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where?: Prisma.leaguesWhereInput;
    orderBy?: Prisma.leaguesOrderByWithRelationInput | Prisma.leaguesOrderByWithRelationInput[];
    cursor?: Prisma.leaguesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaguesScalarFieldEnum | Prisma.LeaguesScalarFieldEnum[];
};
export type countriesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.countriesSelect<ExtArgs> | null;
    omit?: Prisma.countriesOmit<ExtArgs> | null;
    include?: Prisma.countriesInclude<ExtArgs> | null;
};
