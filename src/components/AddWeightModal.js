import React, { useState } from 'react';

function AddWeightModal({ onClose, onSave, currentWeight }) {
  const [weight, setWeight] = useState(currentWeight || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(parseFloat(weight));
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content small" onClick={(e) => e.stopPropagation()}>
        <h2>Add Weight Entry</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="70.0"
              min="0"
              required
              autoFocus
            />
          </div>

          <div className="modal-buttons">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn">
              Save Weight
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddWeightModal;