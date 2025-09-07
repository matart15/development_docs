import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { SpecForm } from '@/components/SpecComponents/SpecForm';
import { SpecPassword } from '@/components/SpecComponents/SpecPassword';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/hooks/useLanguage';

const passwordUpdateSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords don\'t match',
  path: ['confirmPassword'],
});

type PasswordUpdateFormData = z.infer<typeof passwordUpdateSchema>;

export function PasswordUpdateForm() {
  const { t } = useLanguage();

  const form = useForm<PasswordUpdateFormData>({
    resolver: zodResolver(passwordUpdateSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (_data: PasswordUpdateFormData) => {
    try {
      // TODO: Implement password update logic via Edge Function
      // console.log('Update password:', data.password);
      toast.success(t('users.passwordUpdateSuccess'));
      form.reset();
    } catch (error) {
      console.error('Error updating password:', error);
      toast.error(t('users.passwordUpdateError'));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('users.updatePassword')}</CardTitle>
        <CardDescription>
          {t('users.updatePasswordDescription')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SpecForm form={form} onSubmit={onSubmit}>
          <SpecPassword
            formProps={{
              form,
              fieldName: 'password',
              label: t('users.newPassword'),
              isRequired: true,
            }}
            placeholder="Enter new password"
          />
          <SpecPassword
            formProps={{
              form,
              fieldName: 'confirmPassword',
              label: t('users.confirmPassword'),
              isRequired: true,
            }}
            placeholder="Confirm new password"
          />
        </SpecForm>
      </CardContent>
    </Card>
  );
}
