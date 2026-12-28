import { pickupPoints } from '../data.js';

function DeliveryOptions({ delivery, onChange }) {
  return (
    <fieldset>
      <legend>Способ получения</legend>

      <div className="options">
        <label>
          <input
            type="radio"
            name="delivery-method"
            checked={delivery.method === 'pickup'}
            onChange={() => onChange({ method: 'pickup' })}
          />
          Самовывоз
        </label>
        <label>
          <input
            type="radio"
            name="delivery-method"
            checked={delivery.method === 'courier'}
            onChange={() => onChange({ method: 'courier' })}
          />
          Курьер
        </label>
      </div>

      {delivery.method === 'pickup' ? (
        <label>
          Пункт выдачи:{' '}
          <select value={delivery.point} onChange={(e) => onChange({ point: e.target.value })}>
            {pickupPoints.map((point) => (
              <option key={point} value={point}>
                {point}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <div className="options">
          <label>
            Адрес:{' '}
            <input
              type="text"
              value={delivery.address}
              onChange={(e) => onChange({ address: e.target.value })}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={delivery.giftWrap}
              onChange={(e) => onChange({ giftWrap: e.target.checked })}
            />
            Подарочная упаковка (+100 руб.)
          </label>
        </div>
      )}
    </fieldset>
  );
}

export default DeliveryOptions;
