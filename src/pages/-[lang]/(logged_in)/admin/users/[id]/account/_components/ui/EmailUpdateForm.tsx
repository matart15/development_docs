import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { SpecForm } from '@/components/SpecComponents/SpecForm';
import { SpecInput } from '@/components/SpecComponents/SpecInput';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useUpdateUserEmail } from '@/hooks/db/users/mutations/useUpdateUserEmail';
import { useLanguage } from '@/hooks/useLanguage';

const emailUpdateSchema = z.object({
  email: z.string().email('Invalid email address'),
});

type EmailUpdateFormData = z.infer<typeof emailUpdateSchema>;

type EmailUpdateFormProps = {
  currentEmail: string;
  accountId: string;
};

export function EmailUpdateForm({
  currentEmail,
  accountId,
}: EmailUpdateFormProps) {
  const { t } = useLanguage();
  const updateUserEmailMutation = useUpdateUserEmail();

  const form = useForm<EmailUpdateFormData>({
    resolver: zodResolver(emailUpdateSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: EmailUpdateFormData) => {
    try {
      // Don't update if email is the same
      if (data.email === currentEmail) {
        toast.error(t('users.emailSameAsCurrent'));
        return;
      }

      // Update both auth user email and job seeker profile email
      await Promise.all([
        updateUserEmailMutation.mutateAsync({
          userId: accountId,
          email: data.email,
        }),
      ]);

      // Reset form after successful update
      form.reset();
    } catch (error) {
      console.error('Error updating email:', error);
      // Error handling is done in the mutation hooks
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('users.updateEmail')}</CardTitle>
        <CardDescription>{t('users.updateEmailDescription')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">
              {t('users.currentEmail')}
            </label>
            <p className="text-sm text-muted-foreground">{currentEmail}</p>
          </div>
          <SpecForm form={form} onSubmit={onSubmit}>
            <SpecInput
              formProps={{
                form,
                fieldName: 'email',
                label: t('users.newEmail'),
                isRequired: true,
              }}
              type="email"
              placeholder="newemail@example.com"
            />
          </SpecForm>
        </div>
      </CardContent>
    </Card>
  );
}
