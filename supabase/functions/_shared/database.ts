export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  basejump: {
    Tables: {
      account_user: {
        Row: {
          account_id: string;
          account_role: Database['basejump']['Enums']['account_role'];
          user_id: string;
        };
        Insert: {
          account_id: string;
          account_role: Database['basejump']['Enums']['account_role'];
          user_id: string;
        };
        Update: {
          account_id?: string;
          account_role?: Database['basejump']['Enums']['account_role'];
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'account_user_account_id_fkey';
            columns: ['account_id'];
            isOneToOne: false;
            referencedRelation: 'accounts';
            referencedColumns: ['id'];
          },
        ];
      };
      accounts: {
        Row: {
          created_at: string | null;
          created_by: string | null;
          id: string;
          name: string | null;
          personal_account: boolean;
          primary_owner_user_id: string;
          private_metadata: Json | null;
          public_metadata: Json | null;
          slug: string | null;
          updated_at: string | null;
          updated_by: string | null;
        };
        Insert: {
          created_at?: string | null;
          created_by?: string | null;
          id?: string;
          name?: string | null;
          personal_account?: boolean;
          primary_owner_user_id?: string;
          private_metadata?: Json | null;
          public_metadata?: Json | null;
          slug?: string | null;
          updated_at?: string | null;
          updated_by?: string | null;
        };
        Update: {
          created_at?: string | null;
          created_by?: string | null;
          id?: string;
          name?: string | null;
          personal_account?: boolean;
          primary_owner_user_id?: string;
          private_metadata?: Json | null;
          public_metadata?: Json | null;
          slug?: string | null;
          updated_at?: string | null;
          updated_by?: string | null;
        };
        Relationships: [];
      };
      billing_customers: {
        Row: {
          account_id: string;
          active: boolean | null;
          email: string | null;
          id: string;
          provider: string | null;
        };
        Insert: {
          account_id: string;
          active?: boolean | null;
          email?: string | null;
          id: string;
          provider?: string | null;
        };
        Update: {
          account_id?: string;
          active?: boolean | null;
          email?: string | null;
          id?: string;
          provider?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'billing_customers_account_id_fkey';
            columns: ['account_id'];
            isOneToOne: false;
            referencedRelation: 'accounts';
            referencedColumns: ['id'];
          },
        ];
      };
      billing_subscriptions: {
        Row: {
          account_id: string;
          billing_customer_id: string;
          cancel_at: string | null;
          cancel_at_period_end: boolean | null;
          canceled_at: string | null;
          created: string;
          current_period_end: string;
          current_period_start: string;
          ended_at: string | null;
          id: string;
          metadata: Json | null;
          plan_name: string | null;
          price_id: string | null;
          provider: string | null;
          quantity: number | null;
          status: Database['basejump']['Enums']['subscription_status'] | null;
          trial_end: string | null;
          trial_start: string | null;
        };
        Insert: {
          account_id: string;
          billing_customer_id: string;
          cancel_at?: string | null;
          cancel_at_period_end?: boolean | null;
          canceled_at?: string | null;
          created?: string;
          current_period_end?: string;
          current_period_start?: string;
          ended_at?: string | null;
          id: string;
          metadata?: Json | null;
          plan_name?: string | null;
          price_id?: string | null;
          provider?: string | null;
          quantity?: number | null;
          status?: Database['basejump']['Enums']['subscription_status'] | null;
          trial_end?: string | null;
          trial_start?: string | null;
        };
        Update: {
          account_id?: string;
          billing_customer_id?: string;
          cancel_at?: string | null;
          cancel_at_period_end?: boolean | null;
          canceled_at?: string | null;
          created?: string;
          current_period_end?: string;
          current_period_start?: string;
          ended_at?: string | null;
          id?: string;
          metadata?: Json | null;
          plan_name?: string | null;
          price_id?: string | null;
          provider?: string | null;
          quantity?: number | null;
          status?: Database['basejump']['Enums']['subscription_status'] | null;
          trial_end?: string | null;
          trial_start?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'billing_subscriptions_account_id_fkey';
            columns: ['account_id'];
            isOneToOne: false;
            referencedRelation: 'accounts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'billing_subscriptions_billing_customer_id_fkey';
            columns: ['billing_customer_id'];
            isOneToOne: false;
            referencedRelation: 'billing_customers';
            referencedColumns: ['id'];
          },
        ];
      };
      config: {
        Row: {
          billing_provider: string | null;
          enable_personal_account_billing: boolean | null;
          enable_team_account_billing: boolean | null;
          enable_team_accounts: boolean | null;
        };
        Insert: {
          billing_provider?: string | null;
          enable_personal_account_billing?: boolean | null;
          enable_team_account_billing?: boolean | null;
          enable_team_accounts?: boolean | null;
        };
        Update: {
          billing_provider?: string | null;
          enable_personal_account_billing?: boolean | null;
          enable_team_account_billing?: boolean | null;
          enable_team_accounts?: boolean | null;
        };
        Relationships: [];
      };
      invitations: {
        Row: {
          account_id: string;
          account_name: string | null;
          account_role: Database['basejump']['Enums']['account_role'];
          created_at: string | null;
          id: string;
          invitation_type: Database['basejump']['Enums']['invitation_type'];
          invited_by_user_id: string;
          token: string;
          updated_at: string | null;
        };
        Insert: {
          account_id: string;
          account_name?: string | null;
          account_role: Database['basejump']['Enums']['account_role'];
          created_at?: string | null;
          id?: string;
          invitation_type: Database['basejump']['Enums']['invitation_type'];
          invited_by_user_id: string;
          token?: string;
          updated_at?: string | null;
        };
        Update: {
          account_id?: string;
          account_name?: string | null;
          account_role?: Database['basejump']['Enums']['account_role'];
          created_at?: string | null;
          id?: string;
          invitation_type?: Database['basejump']['Enums']['invitation_type'];
          invited_by_user_id?: string;
          token?: string;
          updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'invitations_account_id_fkey';
            columns: ['account_id'];
            isOneToOne: false;
            referencedRelation: 'accounts';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      generate_token: {
        Args: { length: number };
        Returns: string;
      };
      get_accounts_with_role: {
        Args: {
          passed_in_role?: Database['basejump']['Enums']['account_role'];
        };
        Returns: string[];
      };
      get_config: {
        Args: Record<PropertyKey, never>;
        Returns: Json;
      };
      has_role_on_account: {
        Args: {
          account_id: string;
          account_role?: Database['basejump']['Enums']['account_role'];
        };
        Returns: boolean;
      };
      is_set: {
        Args: { field_name: string };
        Returns: boolean;
      };
    };
    Enums: {
      account_role: 'owner' | 'member';
      invitation_type: 'one_time' | '24_hour';
      subscription_status:
        | 'trialing'
        | 'active'
        | 'canceled'
        | 'incomplete'
        | 'incomplete_expired'
        | 'past_due'
        | 'unpaid';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: Record<string, never>;
    Views: {
      [_ in never]: never;
    };
    Functions: {
      accept_invitation: {
        Args: { lookup_invitation_token: string };
        Returns: Json;
      };
      create_account: {
        Args: { name?: string; slug?: string };
        Returns: Json;
      };
      create_invitation: {
        Args: {
          account_id: string;
          account_role: Database['basejump']['Enums']['account_role'];
          invitation_type: Database['basejump']['Enums']['invitation_type'];
        };
        Returns: Json;
      };
      current_user_account_role: {
        Args: { account_id: string };
        Returns: Json;
      };
      delete_invitation: {
        Args: { invitation_id: string };
        Returns: undefined;
      };
      enum_types: {
        Args: Record<PropertyKey, never>;
        Returns: {
          enum_name: string;
          enum_value: string;
        }[];
      };
      get_account: {
        Args: { account_id: string };
        Returns: Json;
      };
      get_account_billing_status: {
        Args: { account_id: string };
        Returns: Json;
      };
      get_account_by_slug: {
        Args: { slug: string };
        Returns: Json;
      };
      get_account_id: {
        Args: { slug: string };
        Returns: string;
      };
      get_account_invitations: {
        Args: {
          account_id: string;
          results_limit?: number;
          results_offset?: number;
        };
        Returns: Json;
      };
      get_account_members: {
        Args: {
          account_id: string;
          results_limit?: number;
          results_offset?: number;
        };
        Returns: Json;
      };
      get_accounts: {
        Args: Record<PropertyKey, never>;
        Returns: Json;
      };
      get_personal_account: {
        Args: Record<PropertyKey, never>;
        Returns: Json;
      };
      get_table_details: {
        Args: { target_table: string };
        Returns: {
          character_maximum_length: number;
          column_default: string;
          column_name: string;
          data_type: string;
          identity_generation: string;
          is_identity: string;
          is_nullable: string;
          table_name: string;
          udt_name: string;
        }[];
      };
      gtrgm_compress: {
        Args: { '': unknown };
        Returns: unknown;
      };
      gtrgm_decompress: {
        Args: { '': unknown };
        Returns: unknown;
      };
      gtrgm_in: {
        Args: { '': unknown };
        Returns: unknown;
      };
      gtrgm_options: {
        Args: { '': unknown };
        Returns: undefined;
      };
      gtrgm_out: {
        Args: { '': unknown };
        Returns: unknown;
      };
      list_public_relations: {
        Args: Record<PropertyKey, never>;
        Returns: {
          table_name: string;
        }[];
      };
      list_public_tables: {
        Args: Record<PropertyKey, never>;
        Returns: {
          table_name: string;
        }[];
      };
      lookup_invitation: {
        Args: { lookup_invitation_token: string };
        Returns: Json;
      };
      remove_account_member: {
        Args: { account_id: string; user_id: string };
        Returns: undefined;
      };
      service_role_upsert_customer_subscription: {
        Args: { account_id: string; customer?: Json; subscription?: Json };
        Returns: undefined;
      };
      set_limit: {
        Args: { '': number };
        Returns: number;
      };
      show_limit: {
        Args: Record<PropertyKey, never>;
        Returns: number;
      };
      show_trgm: {
        Args: { '': string };
        Returns: string[];
      };
      unaccent: {
        Args: { '': string };
        Returns: string;
      };
      unaccent_init: {
        Args: { '': unknown };
        Returns: unknown;
      };
      update_account: {
        Args: {
          account_id: string;
          name?: string;
          public_metadata?: Json;
          replace_metadata?: boolean;
          slug?: string;
        };
        Returns: Json;
      };
      update_account_user_role: {
        Args: {
          account_id: string;
          make_primary_owner?: boolean;
          new_account_role: Database['basejump']['Enums']['account_role'];
          user_id: string;
        };
        Returns: undefined;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema =
  DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  } ? keyof (
      & DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']][
        'Tables'
      ]
      & DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']][
        'Views'
      ]
    )
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
} ? (
    & DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']][
      'Tables'
    ]
    & DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']][
      'Views'
    ]
  )[TableName] extends {
    Row: infer R;
  } ? R
  : never
  : DefaultSchemaTableNameOrOptions extends keyof (
    & DefaultSchema['Tables']
    & DefaultSchema['Views']
  ) ? (
      & DefaultSchema['Tables']
      & DefaultSchema['Views']
    )[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R;
    } ? R
    : never
  : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  } ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']][
      'Tables'
    ]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
} ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']][
    'Tables'
  ][TableName] extends {
    Insert: infer I;
  } ? I
  : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I;
    } ? I
    : never
  : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  } ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']][
      'Tables'
    ]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
} ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']][
    'Tables'
  ][TableName] extends {
    Update: infer U;
  } ? U
  : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U;
    } ? U
    : never
  : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  } ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']][
      'Enums'
    ]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
} ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][
    EnumName
  ]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
  : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  } ? keyof DatabaseWithoutInternals[
      PublicCompositeTypeNameOrOptions['schema']
    ]['CompositeTypes']
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
} ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']][
    'CompositeTypes'
  ][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
  : never;

export const Constants = {
  basejump: {
    Enums: {
      account_role: ['owner', 'member'],
      invitation_type: ['one_time', '24_hour'],
      subscription_status: [
        'trialing',
        'active',
        'canceled',
        'incomplete',
        'incomplete_expired',
        'past_due',
        'unpaid',
      ],
    },
  },
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      application_status_enum: [
        'applied',
        'under_review',
        'approved',
        'rejected',
        'withdrawn',
      ],
      company_type_enum: [
        'listed',
        'unlisted_cap_ge_100m',
        'unlisted_cap_lt_100m',
      ],
      conversation_level_enum: [
        'native',
        'business',
        'daily',
        'simple',
        'greetings_only',
      ],
      employment_type_enum: [
        'full_time',
        'contract',
        'part_time',
        'dispatched',
        'contractor',
        'other',
      ],
      foreign_employee_experience_enum: [
        'currently_hiring',
        'hired_before',
        'never_hired',
      ],
      gender_enum: ['male', 'female'],
      jlpt_level_enum: ['n1', 'n2', 'n3', 'n4', 'n5', 'none'],
      job_status_enum: ['active', 'inactive', 'draft'],
      reading_writing_level_enum: ['can', 'studying', 'cannot'],
      residence_status_enum: [
        'permanent_resident',
        'long_term_resident',
        'spouse_of_japanese',
        'spouse_of_permanent',
        'engineer_specialist',
        'care_worker',
        'specified_skilled_1',
        'specified_skilled_2',
        'student',
        'family_stay',
        'specified_activity',
        'other',
      ],
      salary_type_enum: ['hourly', 'daily', 'monthly', 'annual', 'other'],
      work_shift_enum: ['fixed', 'shift', 'alternating', 'flex', 'other'],
    },
  },
} as const;
