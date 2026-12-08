import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { CATALOGUE_PRODUCTS } from '../data/products';
import { COMPANY } from '../data/company';
import { useLanguage } from '../i18n/LanguageContext';
import './ContactForm.css';

const INITIAL_STATE = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  productType: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s\-()]{6,18}$/;

export default function ContactForm({ defaultProduct = '' }) {
  const { t, getProductCopy } = useLanguage();
  const c = t.contactPage;

  const [form, setForm] = useState({
    ...INITIAL_STATE,
    productType: defaultProduct,
  });
  const [errorKeys, setErrorKeys] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [feedbackPayload, setFeedbackPayload] = useState(null);

  useEffect(() => {
    if (defaultProduct) {
      setForm((prev) => ({ ...prev, productType: defaultProduct }));
    }
  }, [defaultProduct]);

  const validate = (values) => {
    const next = {};
    if (!values.firstName.trim()) next.firstName = 'errFirstName';
    if (!values.lastName.trim()) next.lastName = 'errLastName';
    if (!values.phone.trim()) {
      next.phone = 'errPhoneReq';
    } else if (!PHONE_RE.test(values.phone.trim())) {
      next.phone = 'errPhoneInvalid';
    }
    if (!values.email.trim()) {
      next.email = 'errEmailReq';
    } else if (!EMAIL_RE.test(values.email.trim())) {
      next.email = 'errEmailInvalid';
    }
    if (!values.productType) next.productType = 'errProduct';
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'errMessage';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorKeys[name]) {
      setErrorKeys((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedbackPayload(null);
    }
  };

  const resolveProductDisplayName = (value) => {
    if (value === 'Custom Cut-to-Size / Machining') return c.customCutOption;
    if (value === 'Other') return c.otherOption;
    const matched = CATALOGUE_PRODUCTS.find((p) => p.title === value || p.id === value);
    return matched ? getProductCopy(matched).title : value;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrorKeys(validationErrors);
      setStatus('error');
      setFeedbackPayload({ kind: 'error' });
      return;
    }

    setStatus('loading');
    setFeedbackPayload(null);

    const submittedName = `${form.firstName} ${form.lastName}`.trim();
    const submittedProduct = form.productType;

    // Frontend-only demonstration preview until backend / email integration is connected
    setTimeout(() => {
      setStatus('success');
      setFeedbackPayload({
        kind: 'success',
        name: submittedName,
        productValue: submittedProduct,
      });
      setForm({ ...INITIAL_STATE, productType: defaultProduct });
      setErrorKeys({});
    }, 650);
  };

  const statusMessage =
    feedbackPayload?.kind === 'error'
      ? c.errSummary
      : feedbackPayload?.kind === 'success'
      ? `${c.demoSuccess1} ${feedbackPayload.name} (${resolveProductDisplayName(
          feedbackPayload.productValue
        )}). ${c.demoSuccess2} ${COMPANY.contact.email} / ${COMPANY.contact.phone}.`
      : '';

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="firstName" className="contact-form__label">
            {c.firstName} <span aria-hidden="true">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            placeholder={c.firstNamePh}
            value={form.firstName}
            onChange={handleChange}
            className={`contact-form__input ${errorKeys.firstName ? 'contact-form__input--error' : ''}`}
            aria-invalid={Boolean(errorKeys.firstName)}
            required
          />
          {errorKeys.firstName && <p className="contact-form__err">{c[errorKeys.firstName]}</p>}
        </div>

        <div className="contact-form__field">
          <label htmlFor="lastName" className="contact-form__label">
            {c.lastName} <span aria-hidden="true">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            placeholder={c.lastNamePh}
            value={form.lastName}
            onChange={handleChange}
            className={`contact-form__input ${errorKeys.lastName ? 'contact-form__input--error' : ''}`}
            aria-invalid={Boolean(errorKeys.lastName)}
            required
          />
          {errorKeys.lastName && <p className="contact-form__err">{c[errorKeys.lastName]}</p>}
        </div>
      </div>

      <div className="contact-form__row">
        <div className="contact-form__field">
          <label htmlFor="phone" className="contact-form__label">
            {c.phone} <span aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={c.phonePh}
            value={form.phone}
            onChange={handleChange}
            className={`contact-form__input ${errorKeys.phone ? 'contact-form__input--error' : ''}`}
            aria-invalid={Boolean(errorKeys.phone)}
            required
          />
          {errorKeys.phone && <p className="contact-form__err">{c[errorKeys.phone]}</p>}
        </div>

        <div className="contact-form__field">
          <label htmlFor="email" className="contact-form__label">
            {c.email} <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={c.emailPh}
            value={form.email}
            onChange={handleChange}
            className={`contact-form__input ${errorKeys.email ? 'contact-form__input--error' : ''}`}
            aria-invalid={Boolean(errorKeys.email)}
            required
          />
          {errorKeys.email && <p className="contact-form__err">{c[errorKeys.email]}</p>}
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="productType" className="contact-form__label">
          {c.productType} <span aria-hidden="true">*</span>
        </label>
        <select
          id="productType"
          name="productType"
          value={form.productType}
          onChange={handleChange}
          className={`contact-form__input contact-form__select ${
            errorKeys.productType ? 'contact-form__input--error' : ''
          }`}
          aria-invalid={Boolean(errorKeys.productType)}
          required
        >
          <option value="">{c.productTypePh}</option>
          {CATALOGUE_PRODUCTS.map((p) => {
            const copy = getProductCopy(p);
            return (
              <option key={p.id} value={p.title}>
                {copy.title}
              </option>
            );
          })}
          <option value="Custom Cut-to-Size / Machining">{c.customCutOption}</option>
          <option value="Other">{c.otherOption}</option>
        </select>
        {errorKeys.productType && <p className="contact-form__err">{c[errorKeys.productType]}</p>}
      </div>

      <div className="contact-form__field">
        <label htmlFor="message" className="contact-form__label">
          {c.message} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder={c.messagePh}
          value={form.message}
          onChange={handleChange}
          className={`contact-form__input contact-form__textarea ${
            errorKeys.message ? 'contact-form__input--error' : ''
          }`}
          aria-invalid={Boolean(errorKeys.message)}
          required
        />
        {errorKeys.message && <p className="contact-form__err">{c[errorKeys.message]}</p>}
      </div>

      {status !== 'idle' && statusMessage && (
        <div
          role={status === 'error' ? 'alert' : 'status'}
          className={`contact-form__feedback ${
            status === 'success'
              ? 'contact-form__feedback--success'
              : status === 'error'
              ? 'contact-form__feedback--error'
              : ''
          }`}
        >
          {status === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <p>{statusMessage}</p>
        </div>
      )}

      <div className="contact-form__actions">
        <button
          type="submit"
          className="btn btn--primary"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={16} className="contact-form__spin" />
              <span>{c.submittingBtn}</span>
            </>
          ) : (
            <>
              <span>{c.submitBtn}</span>
              <Send size={15} className="rtl-flip" />
            </>
          )}
        </button>
        <span className="tech-label">{t.common.frontendDemoTag}</span>
      </div>
    </form>
  );
}
