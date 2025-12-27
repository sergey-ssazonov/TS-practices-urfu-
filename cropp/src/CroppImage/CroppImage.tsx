import { UploadOutlined } from '@ant-design/icons';
import { Button, Upload, message } from 'antd';
import type { RcFile } from 'antd/es/upload';
import { type FC, useRef, useState } from 'react';
import type { Crop, PixelCrop } from 'react-image-crop';

import { Cropper } from './Cropper';
import { PreviewImage } from './PreviewImage';

export const CroppImage: FC = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('image.png');

  const [crop, setCrop] = useState<Crop>({
    unit: '%',
    width: 60,
    height: 60,
    x: 20,
    y: 20,
  });
  const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null);

  const imgRef = useRef<HTMLImageElement | null>(null);

  const [imgLoadKey, setImgLoadKey] = useState(0);

  const [croppedBlob, setCroppedBlob] = useState<Blob | null>(null);

  const beforeUpload = (file: RcFile) => {
    const reader = new FileReader();

    reader.onload = () => {
      setImageSrc(typeof reader.result === 'string' ? reader.result : null);
      setFileName(file.name || 'image.png');

      setCompletedCrop(null);
      setCroppedBlob(null);
      setImgLoadKey(0);
      setCrop({ unit: '%', width: 60, height: 60, x: 20, y: 20 });

      message.success(`${file.name ?? 'Файл'} загружен успешно.`);
    };

    reader.onerror = () => message.error('Не удалось прочитать файл.');
    reader.readAsDataURL(file);

    return false;
  };

  const downloadCropped = () => {
    if (!croppedBlob) return;

    const url = URL.createObjectURL(croppedBlob);

    const base = fileName.replace(/\.[^/.]+$/, '') || 'image';
    const outName = `${base}-cropped.png`;

    const a = document.createElement('a');
    a.href = url;
    a.download = outName;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className="p-6 flex flex-col items-center gap-4">
      <h1 className="">
        Загрузите фото, чтобы обрезать его и скачать
      </h1>
      <div className="flex gap-2">
        <Upload
          accept="image/*"
          showUploadList={false}
          beforeUpload={beforeUpload}
        >
          <Button icon={<UploadOutlined />}>Загрузить изображение</Button>
        </Upload>

        <Button
          type="primary"
          disabled={!croppedBlob}
          onClick={downloadCropped}
        >
          Скачать обрезку
        </Button>
      </div>

      {imageSrc && (
        <div className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 md:w-1/2 w-full">
          <Cropper
            ref={imgRef}
            imageSrc={imageSrc}
            crop={crop}
            onCropChange={setCrop}
            onCropComplete={setCompletedCrop}
            onImageLoad={() => setImgLoadKey((k) => k + 1)}
          />

          <PreviewImage
            imgRef={imgRef}
            imgLoadKey={imgLoadKey}
            completedCrop={completedCrop}
            onBlobChange={setCroppedBlob}
            className="mt-1"
          />
        </div>
      )}
    </section>
  );
};
