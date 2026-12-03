function CheckEmailPage() {
  return (
    <main className="auth-page">
      <section className="auth-card auth-card-login" aria-labelledby="check-email-title">
        <h1 id="check-email-title">Check your email</h1>
        <p className="auth-message" role="status">
          If an account matches that email, a password reset link is on its way.
          Open the link in your email to choose a new password. Check your spam folder too.
        </p>
        <div className="auth-actions auth-actions-center">
          <a className="auth-button" href="/login">BACK TO LOG IN</a>
        </div>
      </section>
    </main>
  )
}

export default CheckEmailPage
