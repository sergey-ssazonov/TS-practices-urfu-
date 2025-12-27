import { forwardRef } from 'react';
import ReactCrop, { type Crop, type PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

type CropperProps = {
  imageSrc: string;
  crop: Crop;
  onCropChange: (crop: Crop) => void;
  onCropComplete: (crop: PixelCrop) => void;
  onImageLoad?: () => void;
};

export const Cropper = forwardRef<HTMLImageElement, CropperProps>(
  ({ imageSrc, crop, onCropChange, onCropComplete, onImageLoad }, ref) => {
    return (
      <ReactCrop
        crop={crop}
        onChange={(_, percentCrop) => onCropChange(percentCrop)}
        onComplete={(c) => onCropComplete(c)}
        keepSelection
        className='w-fit'
      >
          <img
            ref={ref}
            src={imageSrc}
            alt="uploaded"
            className="max-w-full max-h-[60vh] w-auto h-auto object-contain"
            onLoad={(e) => {
              onImageLoad?.();

              const img = e.currentTarget;

              const pxCrop = {
                unit: 'px' as const,
                x: ((crop.x ?? 0) / 100) * img.width,
                y: ((crop.y ?? 0) / 100) * img.height,
                width: ((crop.width ?? 0) / 100) * img.width,
                height: ((crop.height ?? 0) / 100) * img.height,
              };

              onCropComplete(pxCrop);
            }}
          />
      </ReactCrop>
    );
  }
);

