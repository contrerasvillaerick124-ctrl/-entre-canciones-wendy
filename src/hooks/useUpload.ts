import { useState, useCallback } from 'react';
import { uploadImage, uploadAudio } from '../lib/api';

export type UploadBucket = 'covers' | 'memories' | 'audio' | 'poemas';

export interface UseUploadReturn {
  upload: (file: File, bucket: UploadBucket) => Promise<{ url: string | null; error: string | null }>;
  uploading: boolean;
}

export function useUpload(): UseUploadReturn {
  const [uploading, setUploading] = useState(false);

  const upload = useCallback(async (file: File, bucket: UploadBucket) => {
    setUploading(true);
    try {
      const { publicUrl, error } = bucket === 'audio'
        ? await uploadAudio(file)
        : await uploadImage(file, bucket);
      return { url: publicUrl, error };
    } finally {
      setUploading(false);
    }
  }, []);

  return { upload, uploading };
}
