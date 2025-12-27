import { type FC } from 'react';

type ButtonGeoProps = {
  onClick: () => void;
  disabled?: boolean;
};

const ButtonGeo: FC<ButtonGeoProps> = ({ onClick, disabled }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="h-11 w-11 shrink-0 rounded-2xl border border-gray-400 grid place-items-center disabled:opacity-50"
      aria-label="Определить местоположение"
      title="Определить местоположение"
    >
       <img src="/geo.svg" />
    </button>
  );
};

export default ButtonGeo;
