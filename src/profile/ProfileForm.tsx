import { FormEvent, useId, useState } from "react";
import {
  BIO_MAX_LENGTH,
  isProfileValid,
  validateBio,
  validateDisplayName,
  validatePhone,
  validateWebsite,
} from "./profileValidation";
import type { ProfileField, ProfileFieldErrors, ProfileFormValues } from "./types";
import "./profile.css";

const emptyValues: ProfileFormValues = {
  displayName: "",
  phone: "",
  website: "",
  bio: "",
};

const validators: Record<
  ProfileField,
  (value: string) => string | undefined
> = {
  displayName: validateDisplayName,
  phone: validatePhone,
  website: validateWebsite,
  bio: validateBio,
};

export default function ProfileForm() {
  const formId = useId();
  const [values, setValues] = useState<ProfileFormValues>(emptyValues);
  const [errors, setErrors] = useState<ProfileFieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const formIsValid = isProfileValid(values);

  function setField(field: ProfileField, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    setSubmitted(false);

    const message = validators[field](value);
    setErrors((current) => {
      const next = { ...current };
      if (message) {
        next[field] = message;
      } else {
        delete next[field];
      }
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = {
      displayName: validateDisplayName(values.displayName),
      phone: validatePhone(values.phone),
      website: validateWebsite(values.website),
      bio: validateBio(values.bio),
    };
    const compact: ProfileFieldErrors = {};
    for (const [key, message] of Object.entries(nextErrors)) {
      if (message) compact[key as ProfileField] = message;
    }
    setErrors(compact);
    if (Object.keys(compact).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  }

  return (
    <section className="profile">
      <h2>Profile settings</h2>
      <p className="profile__hint">
        Display name is required. Phone and website are optional. Bio can be up
        to {BIO_MAX_LENGTH} characters.
      </p>

      {submitted ? (
        <p className="profile__success" role="status">
          Profile saved.
        </p>
      ) : null}

      <form className="profile__form" onSubmit={handleSubmit} noValidate>
        <div className="profile__field">
          <label htmlFor={`${formId}-displayName`}>Display name</label>
          <input
            id={`${formId}-displayName`}
            name="displayName"
            type="text"
            autoComplete="nickname"
            value={values.displayName}
            onChange={(event) => setField("displayName", event.target.value)}
            onBlur={(event) => setField("displayName", event.target.value)}
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={
              errors.displayName ? `${formId}-displayName-error` : undefined
            }
          />
          {errors.displayName ? (
            <p
              id={`${formId}-displayName-error`}
              className="profile__error"
              role="alert"
            >
              {errors.displayName}
            </p>
          ) : null}
        </div>

        <div className="profile__field">
          <label htmlFor={`${formId}-phone`}>Phone (optional)</label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+14155552671"
            value={values.phone}
            onChange={(event) => setField("phone", event.target.value)}
            onBlur={(event) => setField("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? `${formId}-phone-error` : undefined
            }
          />
          {errors.phone ? (
            <p
              id={`${formId}-phone-error`}
              className="profile__error"
              role="alert"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="profile__field">
          <label htmlFor={`${formId}-website`}>Website (optional)</label>
          <input
            id={`${formId}-website`}
            name="website"
            type="url"
            autoComplete="url"
            placeholder="https://example.com"
            value={values.website}
            onChange={(event) => setField("website", event.target.value)}
            onBlur={(event) => setField("website", event.target.value)}
            aria-invalid={Boolean(errors.website)}
            aria-describedby={
              errors.website ? `${formId}-website-error` : undefined
            }
          />
          {errors.website ? (
            <p
              id={`${formId}-website-error`}
              className="profile__error"
              role="alert"
            >
              {errors.website}
            </p>
          ) : null}
        </div>

        <div className="profile__field">
          <label htmlFor={`${formId}-bio`}>Bio</label>
          <textarea
            id={`${formId}-bio`}
            name="bio"
            rows={4}
            maxLength={BIO_MAX_LENGTH}
            value={values.bio}
            onChange={(event) => setField("bio", event.target.value)}
            onBlur={(event) => setField("bio", event.target.value)}
            aria-invalid={Boolean(errors.bio)}
            aria-describedby={`${formId}-bio-count${errors.bio ? ` ${formId}-bio-error` : ""}`}
          />
          <p id={`${formId}-bio-count`} className="profile__count">
            {values.bio.length}/{BIO_MAX_LENGTH}
          </p>
          {errors.bio ? (
            <p
              id={`${formId}-bio-error`}
              className="profile__error"
              role="alert"
            >
              {errors.bio}
            </p>
          ) : null}
        </div>

        <button type="submit" disabled={!formIsValid}>
          Save profile
        </button>
      </form>
    </section>
  );
}
