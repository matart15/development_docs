import { useMemo } from "react";

import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";

export function useProfileValidation() {
  const { userType } = useAuth();

  const profileValidation = useMemo(() => {
    // Only job seekers (userType === undefined) need profile validation
    if (userType !== undefined) {
      return {
        isProfileComplete: true,
        needsRedirect: false,
        redirectTo: null,
      };
    }

    // For job seekers, we need to check if they have a complete profile
    // This will be checked in the layout component when we have the user
    return {
      isProfileComplete: false, // Will be updated in layout
      needsRedirect: false, // Will be updated in layout
      redirectTo: "/user/profile/setup",
    };
  }, [userType]);

  return profileValidation;
}

/**
 * Check if a job seeker profile is complete by validating required fields
 */
export async function checkJobSeekerProfileComplete(): Promise<boolean> {
  try {
    // First get the user's personal account using RPC
    const { data: accounts } = await supabase.rpc("get_accounts");

    const typedAccounts = accounts as any[];
    const personalAccount = typedAccounts?.find((acc) => acc.personal_account);

    if (!personalAccount) {
      return false;
    }

    // Then check the profile using the account_id
    const { data: profile, error } = await (supabase as any)
      .from("job_seeker_profiles")
      .select(
        "last_name, first_name, date_of_birth, gender, phone, nationality, residence_status, postal_code, jp_conversation, jp_read_write",
      )
      .eq("account_id", personalAccount.account_id)
      .single();

    if (error || !profile) {
      return false;
    }

    // Check all required fields are present and not empty
    const requiredFields = [
      "last_name",
      "first_name",
      "date_of_birth",
      "gender",
      "phone",
      "nationality",
      "residence_status",
      "postal_code",
      "jp_conversation",
      "jp_read_write",
    ];

    const isComplete = requiredFields.every((field) => {
      const value = profile[field as keyof typeof profile];
      return value !== null && value !== undefined && value !== "";
    });

    return isComplete;
  } catch (error) {
    console.error("Error checking profile completion:", error);
    return false;
  }
}
