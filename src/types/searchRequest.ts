export type SearchRequestBody = {
  aggregate?: boolean;
  offset?: number;
  size?: number;
  currency?: string;
  lang?: string;
}

export type TorreQueryParams = {
  currency?: "USD" | "EUR";
  periodicity?: "hourly" | "daily";
  lang?: "en" | "es";
  size?: number;
  contextFeature?: "job_feed";
};

export type KeywordFilter = {
  keywords: {
    term: string;
    locale: string;
  };
};

export type LanguageFilter = {
  language: {
    term: string;
    fluency: "basic" | "conversational" | "fully-fluent" | "native";
  };
};

export type SkillRoleFilter = {
  "skill/role": {
    text: string;
    proficiency: "beginner" | "intermediate" | "expert";
  };
};

export type StatusFilter = {
  status: {
    code: "open" | "closed";
  };
};

export type TorreSearchCondition =
  | KeywordFilter
  | LanguageFilter
  | SkillRoleFilter
  | StatusFilter;

export type TorreAdvancedSearch = {
  and: TorreSearchCondition[];
};