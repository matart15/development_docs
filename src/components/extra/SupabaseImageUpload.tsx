import { useRef, useState } from 'react';

import { supabase } from '@/lib/supabase';

import { DeleteConfirmation } from '../DeleteConfirmation';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Label } from '../ui/label';
import { SupabaseImage } from './SupabaseImage';

type SupabaseImageUploadProps = {
  bucketName: string;
  directory: string;
  value: string | null;
  onChange: (next: string | null) => void;
  label?: string;
  isPublic?: boolean;
  placeholderSrc?: string;
};

export function SupabaseImageUpload({
  bucketName,
  directory,
  value,
  onChange,
  label = '画像',
  isPublic = true,
  placeholderSrc,
}: SupabaseImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const DEFAULT_PLACEHOLDER = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'128\' height=\'72\' viewBox=\'0 0 128 72\'><rect width=\'100%\' height=\'100%\' fill=\'%23f1f5f9\'/><rect x=\'36\' y=\'20\' width=\'56\' height=\'32\' rx=\'4\' fill=\'%23e2e8f0\'/></svg>')}`;

  const handleSelectFile = async (file: File | null) => {
    if (!file) {
      return;
    }
    setIsUploading(true);
    try {
      const ext = file.name.split('.').pop() || 'jpg';
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const fullPath = `${directory}/${fileName}`;
      const { error } = await supabase.storage.from(bucketName).upload(fullPath, file, {
        cacheControl: '3600',
        upsert: false,
      });
      if (error) {
        throw error;
      }
      onChange(fullPath);
    } catch (e) {
      console.error('Failed to upload image', e);
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = async () => {
    if (!value) {
      onChange(null);
      return;
    }
    try {
      await supabase.storage.from(bucketName).remove([value]);
    } catch (err) {
      console.error('Failed to delete image', err);
    }
    onChange(null);
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Card>
        <CardContent className="p-2">
          <div className="relative aspect-video w-full overflow-hidden rounded bg-muted/40">
            {value
              ? (
                  <SupabaseImage
                    className="h-full w-full object-cover"
                    supabase={supabase}
                    bucketName={bucketName as any}
                    path={value}
                    isPublic={isPublic as any}
                    fallbackImage={placeholderSrc ?? DEFAULT_PLACEHOLDER}
                  />
                )
              : placeholderSrc
                ? (
                    <img
                      className="h-full w-full object-cover"
                      src={placeholderSrc}
                      alt="placeholder"
                    />
                  )
                : (
                    <div className="h-full w-full bg-muted flex items-center justify-center text-muted-foreground text-xs">
                      画像がアップロードされていません
                    </div>
                  )}
            <div className="absolute right-2 top-2 flex gap-2">
              {value && (
                <DeleteConfirmation
                  onOk={async () => {
                    await handleRemove();
                    return { data: true, error: null } as any;
                  }}
                />
              )}
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isUploading}
                onClick={() => inputRef.current?.click()}
              >
                {isUploading ? 'アップロード中…' : value ? '変更' : 'アップロード'}
              </Button>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.currentTarget.files?.[0] ?? null;
                void handleSelectFile(file);
                if (e.currentTarget) {
                  e.currentTarget.value = '';
                }
              }}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
