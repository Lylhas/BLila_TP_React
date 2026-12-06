type ActionButtonProps = {
  label: string;
  onClick: () => void;
};
const ActionButton = ({ label, onClick }: ActionButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full py-2 rounded-lg font-medium text-sm transition-colors`}
    >
      {label}
    </button>
  );
};
  

export default ActionButton