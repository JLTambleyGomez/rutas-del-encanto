'use client';

import { useEffect } from 'react';
import styles from './PaymentSuccess.module.css'; // Importing the CSS Module

export default function PaymentSuccess() {

    useEffect(() => {
        // Animation for page load transition
        const successMessage = document.getElementById('success-message');
        if (successMessage) {
            successMessage.classList.add(styles.alertFadeIn);
        }
    }, []);

    return (
        <div className={styles.paymentSuccessPage}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6">
                        <div id="success-message" className={`alert text-center shadow ${styles.alert}`}>
                            <h3 className={styles.mt_3}>Payment Successful!</h3>
                            <p className={styles.p}>
                                Your payment has been processed successfully. 🎉
                                <br />
                                A confirmation email with the details of your booking has been sent. Check your inbox for more information.
                            </p>
                            <a href="/" className={`btn btn-primary mt-4 ${styles.btnPrimary}`}>Return to Home Page</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
