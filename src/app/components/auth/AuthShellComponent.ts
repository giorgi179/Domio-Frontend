import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Auth page layout for registration and email verification. */
@Component({
  selector: 'app-auth-shell',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="auth-shell">
      <svg class="skyline" viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path fill="var(--sky1)" d="M0 400V250l70-50 70 50v-30l60-50 60 50v-20l80-60 80 60v40l70-60 70 60v-40l90-70 90 70v30l70-50 70 50v-20l80-60 80 60v20l70-40 70 40v-30l90-60 90 60v230z" />
        <path fill="var(--sky2)" d="M0 400V310l60-40 60 40v-20l70-50 70 50v30l80-60 80 60v-30l60-40 60 40v20l90-70 90 70v-20l70-50 70 50v20l80-60 80 60v-30l70-50 70 50v90z" />
        <path fill="var(--sky3)" d="M0 400V350l80-50 80 50v-10l70-40 70 40v20l90-60 90 60v-10l80-50 80 50v-20l90-60 90 60v30l80-50 80 50v-10l70-40 70 40v70z" />
      </svg>

      <div class="stage"><router-outlet /></div>
    </div>
  `
})
export class AuthShellComponent {}