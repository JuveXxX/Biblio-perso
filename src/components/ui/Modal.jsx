// Fenêtre modale(confirmation, etc)

const Modal = ({ children, onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 py-6 overflow-y-auto"
      onClick={onClose}
    >
      <div className="w-full max-w-lg my-auto" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default Modal