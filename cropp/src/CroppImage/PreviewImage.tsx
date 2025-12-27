import { type FC, useEffect, useRef, useState } from 'react';
import type { PixelCrop } from 'react-image-crop';

type PreviewImageProps = {
  imgRef: React.RefObject<HTMLImageElement | null>;
  imgLoadKey: number;
  completedCrop: PixelCrop | null;
  onBlobChange?: (blob: Blob | null) => void;
  className?: string;
};

export const PreviewImage: FC<PreviewImageProps> = ({
  imgRef,
  imgLoadKey,
  completedCrop,
  onBlobChange,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const objectUrlRef = useRef<string | null>(null);
  const revokeObjectUrl = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  };

  useEffect(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    const crop = completedCrop;

    if (!img || !canvas || !crop || crop.width <= 0 || crop.height <= 0) {
      onBlobChange?.(null);
      revokeObjectUrl();
      setPreviewUrl(null);
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scaleX = img.naturalWidth / img.width;
    const scaleY = img.naturalHeight / img.height;

    const pixelRatio = window.devicePixelRatio ?? 1;

    canvas.width = Math.floor(crop.width * scaleX * pixelRatio);
    canvas.height = Math.floor(crop.height * scaleY * pixelRatio);

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.imageSmoothingQuality = 'high';

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(
      img,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width * scaleX,
      crop.height * scaleY
    );

    let cancelled = false;

    canvas.toBlob(
      (blob) => {
        if (cancelled) return;

        if (!blob) {
          onBlobChange?.(null);
          return;
        }

        onBlobChange?.(blob);

        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
      },
      'image/png',
      1
    );

    return () => {
      cancelled = true;
    };
  }, [completedCrop, imgLoadKey, imgRef, onBlobChange]);

  useEffect(() => {
    return () => {
      revokeObjectUrl();
    };
  }, []);

  return (
    <div className={className}>
      <span>Предпросмотр:</span>

      <canvas ref={canvasRef} className="hidden" />

      {previewUrl && (
        <img
          src={previewUrl}
          alt="cropped preview"
          className="max-w-full max-h-[40vh] object-contain border border-slate-200"
        />
      )}
    </div>
  );
};
