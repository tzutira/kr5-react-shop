export default function OrderDialog() {
  return (
    <>
      <dialog className="order-dialog" id="order-dialog" aria-labelledby="order-dialog-title">
        <h2 className="order-dialog__title" id="order-dialog-title" tabIndex="-1">Оформление заявки</h2>
        <form className="order-form" id="order-form" action="#" method="post" noValidate>
          <p className="order-form__hint">Поля со звёздочкой (*) обязательны. Учебная форма не отправляет данные на сервер.</p>
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="selected-product">Товар</label>
            <input className="order-form__input" id="selected-product" name="selected-product" type="text" readOnly
              placeholder="Консультация по подбору часов" />
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="order-name">Имя *</label>
            <input className="order-form__input" id="order-name" name="name" type="text" placeholder="Введите ваше имя"
              minLength="2" autoComplete="given-name" required aria-describedby="order-name-error" />
            <p className="form-error" id="order-name-error" hidden></p>
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="order-email">E-mail *</label>
            <input className="order-form__input" id="order-email" name="email" type="email" placeholder="example@mail.ru"
              autoComplete="email" required aria-describedby="order-email-error" />
            <p className="form-error" id="order-email-error" hidden></p>
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="order-phone">Телефон *</label>
            <input className="order-form__input" aria-describedby="order-phone-hint order-phone-error" id="order-phone"
              name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+7 (900) 000-00-00"
              pattern="^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$" required />
            <small className="order-form__hint" id="order-phone-hint">Формат: +7 (900) 000-00-00</small>
            <p className="form-error" id="order-phone-error" hidden></p>
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="order-contact-method">
              Предпочтительный способ связи *</label>

            <select className="order-form__select" id="order-contact-method" name="contact-method" required
              aria-describedby="order-contact-method-error">
              <option value="">Выберите способ связи</option>
              <option value="email">Электронная почта</option>
              <option value="phone">Телефонный звонок</option>
            </select>
            <p className="form-error" id="order-contact-method-error" hidden></p>
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="order-topic">Тема заявки *</label>
            <select className="order-form__select" id="order-topic" name="topic" required aria-describedby="order-topic-error">
              <option value="">Выберите тему</option>
              <option value="product">Заказ товара</option>
              <option value="consultation">Консультация</option>
              <option value="delivery">Доставка</option>
            </select>
            <p className="form-error" id="order-topic-error" hidden></p>
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="order-comment">Комментарий</label>
            <textarea className="order-form__textarea" id="order-comment" name="comment" rows="4"
              placeholder="Укажите дополнительную информацию"></textarea>
          </div>

          <div className="order-form__field order-form__field--checkbox">
            <label className="order-form__label" htmlFor="order-agreement">
              <input className="order-form__checkbox" id="order-agreement" name="agreement" type="checkbox" required
                aria-describedby="order-agreement-error" />
              Я согласен на обработку данных для ответа на заявку *</label>
            <p className="form-error" id="order-agreement-error" hidden></p>
          </div>

          <div className="order-form__actions">
            <button className="button button--secondary" type="button" id="close-order-dialog">Закрыть</button>
            <button className="button button--primary" type="submit">Отправить заявку</button>
          </div>
        </form>
      </dialog>
      <p className="success-message" id="success-message" role="status" tabIndex="-1" hidden>Заявка проверена. Это учебная
        демонстрация —
        данные не отправлены.</p>
    </>
  );
}
