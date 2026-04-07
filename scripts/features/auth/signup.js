import { state } from '../../shared/state.js';
import { showToast } from '../../shared/utils.js';

export function setupSignupForm() {
    console.log('[Signup] setupSignupForm initialized');

    const form = document.getElementById('signupForm');
    if (!form) {
        console.log('[Signup] Form not found');
        return;
    }

    console.log('[Signup] Form found');


    const btnSendOtp = document.getElementById('btnSendOtp');
    const otpSentMsg = document.getElementById('otpSentMsg');

    if (btnSendOtp) {
        btnSendOtp.addEventListener('click', (e) => {
            e.preventDefault();
            const phone = document.getElementById('phone')?.value.trim();
            if (!phone) {
                showToast('Warning', 'Please enter your phone number first to receive OTP.', 'warning');
                return;
            }
            if (otpSentMsg) otpSentMsg.classList.remove('d-none');
            showToast('OTP Sent', 'Mock OTP (123456) has been sent to ' + phone, 'success');
        });
    }

    // Apply real-time validation helper
    import('../../shared/utils.js').then(m => {
        m.setupRealtimeValidation('signupForm');
    });

    form.addEventListener('submit', (e) => {
        console.log('[Signup] Submit triggered');
        e.preventDefault();
        e.stopPropagation();
        console.log('[Signup] Form validity:', form.checkValidity());
        if (form.checkValidity()) {
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const otp = document.getElementById('otp').value.trim();
            console.log('[Signup] OTP entered:', otp);
            if (!otp || otp.length !== 6) {
                showToast('Error', 'Invalid OTP. Please enter a valid 6-digit OTP.', 'danger');
                return;
            }

            // Map payload to new backend schema
            const backendPayload = {
                fullName: `${firstName} ${lastName}`,
                email: email,
                phone: phone,
                password: otp,
                role: 'ATTENDEE'
            };

            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Creating...';

            const showSuccessModal = () => {
                let modalEl = document.getElementById('signupSuccessModal');
                if (!modalEl) {
                    modalEl = document.createElement('div');
                    modalEl.id = 'signupSuccessModal';
                    modalEl.className = 'modal fade';
                    modalEl.tabIndex = -1;
                    modalEl.innerHTML = `
                        <div class="modal-dialog modal-dialog-centered">
                            <div class="modal-content border-0 shadow-lg rounded-4 text-center p-4">
                                <div class="modal-body">
                                    <i data-lucide="party-popper" class="text-primary mb-3 mx-auto" width="48" height="48"></i>
                                    <h4 class="fw-bold text-neutral-900 mb-2">Account Created!</h4>
                                    <p class="text-neutral-500 mb-0">Welcome to SyncEvent! Redirecting you to login...</p>
                                </div>
                            </div>
                        </div>
                    `;
                    document.body.appendChild(modalEl);
                    if (window.initIcons) window.initIcons();
                }
                const bsModal = new window.bootstrap.Modal(modalEl);
                modalEl.addEventListener('shown.bs.modal', () => {
                    setTimeout(() => window.location.href = '/pages/auth/login.html', 1500);
                }, { once: true });
                bsModal.show();
            };

            import('../../shared/utils.js').then(({ apiFetch }) => {
                apiFetch('/auth/register', {
                    method: 'POST',
                    body: JSON.stringify(backendPayload)
                })
                .then(res => showSuccessModal())
                .catch(err => {
                    btn.disabled = false;
                    btn.innerHTML = originalText;
                    showToast('Registration Error', err.message || 'Failed to create account', 'danger');
                });
            });
        } else {
            showToast('Error', 'Please fill in all required fields correctly.', 'danger');
        }
    });

}
