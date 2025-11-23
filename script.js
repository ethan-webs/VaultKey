// VaultKey - Password Manager JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Password Generation Animation
    const passwordDisplay = document.getElementById('passwordDisplay');
    const vaultIcon = document.getElementById('vaultIcon');
    const generateBtn = document.getElementById('generateBtn');
    const storeBtn = document.getElementById('storeBtn');
    
    let generatedPassword = '';
    let isGenerating = false;
    let isStored = false;
    
    // Password generation function
    function generatePassword() {
        const length = 16;
        const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
        let password = '';
        
        for (let i = 0; i < length; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        
        return password;
    }
    
    // Animate password generation
    function animatePasswordGeneration() {
        if (isGenerating) return;
        
        isGenerating = true;
        generateBtn.disabled = true;
        passwordDisplay.classList.add('generating');
        
        // Show generating animation
        const generatingText = 'Generating secure password...';
        let charIndex = 0;
        
        const typeInterval = setInterval(() => {
            if (charIndex < generatingText.length) {
                passwordDisplay.querySelector('.password-text').textContent = generatingText.substring(0, charIndex + 1);
                charIndex++;
            } else {
                clearInterval(typeInterval);
                
                // Generate actual password with typing effect
                generatedPassword = generatePassword();
                let passwordIndex = 0;
                
                const passwordInterval = setInterval(() => {
                    if (passwordIndex < generatedPassword.length) {
                        passwordDisplay.querySelector('.password-text').textContent = generatedPassword.substring(0, passwordIndex + 1);
                        passwordIndex++;
                    } else {
                        clearInterval(passwordInterval);
                        
                        // Complete generation
                        setTimeout(() => {
                            passwordDisplay.classList.remove('generating');
                            generateBtn.disabled = false;
                            storeBtn.disabled = false;
                            isGenerating = false;
                            
                            // Add success animation
                            passwordDisplay.style.transform = 'scale(1.02)';
                            setTimeout(() => {
                                passwordDisplay.style.transform = 'scale(1)';
                            }, 200);
                        }, 500);
                    }
                }, 100);
            }
        }, 50);
    }
    
    // Animate password storage
    function animatePasswordStorage() {
        if (isStored || !generatedPassword) return;
        
        isStored = true;
        storeBtn.disabled = true;
        
        // Animate vault icon
        vaultIcon.classList.add('locked');
        
        // Animate password display
        passwordDisplay.style.transform = 'scale(0.95)';
        passwordDisplay.style.opacity = '0.7';
        
        // Show storage animation
        const storageText = 'Password securely stored in vault';
        passwordDisplay.querySelector('.password-text').textContent = storageText;
        
        // Add success effects
        setTimeout(() => {
            passwordDisplay.style.transform = 'scale(1)';
            passwordDisplay.style.opacity = '1';
            passwordDisplay.style.borderColor = 'var(--accent-green)';
            passwordDisplay.style.boxShadow = '0 0 20px rgba(0, 204, 102, 0.3)';
            
            // Show success message
            setTimeout(() => {
                passwordDisplay.querySelector('.password-text').textContent = '✓ Password secured in vault';
                passwordDisplay.querySelector('.password-text').style.color = 'var(--accent-green)';
            }, 1000);
        }, 500);
        
        // Reset after 3 seconds
        setTimeout(() => {
            resetAnimation();
        }, 3000);
    }
    
    // Reset animation
    function resetAnimation() {
        generatedPassword = '';
        isStored = false;
        isGenerating = false;
        
        passwordDisplay.querySelector('.password-text').textContent = 'Click to generate';
        passwordDisplay.querySelector('.password-text').style.color = 'var(--accent-green)';
        passwordDisplay.style.borderColor = 'var(--border-color)';
        passwordDisplay.style.boxShadow = 'none';
        passwordDisplay.classList.remove('generating');
        
        vaultIcon.classList.remove('locked');
        generateBtn.disabled = false;
        storeBtn.disabled = true;
    }
    
    // Event listeners
    generateBtn.addEventListener('click', animatePasswordGeneration);
    storeBtn.addEventListener('click', animatePasswordStorage);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add fade-in animation to elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.feature-card, .pricing-card, .accordion-item').forEach(el => {
        observer.observe(el);
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(13, 13, 13, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'var(--bg-primary)';
            header.style.backdropFilter = 'none';
        }
    });
    
    // CTA Button click handler
    document.querySelector('.cta-button').addEventListener('click', function() {
        // Scroll to pricing section
        document.getElementById('pricing').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
    
    // Pricing card hover effects
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(-5px)';
                this.style.boxShadow = '0 10px 30px rgba(0, 204, 102, 0.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            }
        });
    });
    
    // Feature card click effects
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px)';
            }, 150);
        });
    });
    
    // Accordion animation enhancement
    document.querySelectorAll('.accordion-button').forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'rotate(180deg)';
                setTimeout(() => {
                    icon.style.transform = 'rotate(0deg)';
                }, 300);
            }
        });
    });
    
    // Add loading state to buttons
    function addLoadingState(button, text = 'Loading...') {
        const originalText = button.textContent;
        button.textContent = text;
        button.disabled = true;
        button.classList.add('loading');
        
        return () => {
            button.textContent = originalText;
            button.disabled = false;
            button.classList.remove('loading');
        };
    }
    
    // Simulate form submissions with loading states
    document.querySelectorAll('.pricing-card .btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const resetLoading = addLoadingState(this, 'Processing...');
            
            setTimeout(() => {
                resetLoading();
                // Show success message
                const originalText = this.textContent;
                this.textContent = '✓ Success!';
                this.style.backgroundColor = 'var(--accent-green)';
                this.style.borderColor = 'var(--accent-green)';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.backgroundColor = '';
                    this.style.borderColor = '';
                }, 2000);
            }, 1500);
        });
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && document.activeElement.classList.contains('btn')) {
            document.activeElement.click();
        }
    });
    
    // Initialize tooltips if Bootstrap tooltips are used
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Add security-focused easter egg
    let clickCount = 0;
    document.querySelector('.brand-icon').addEventListener('click', function() {
        clickCount++;
        if (clickCount === 5) {
            // Show security message
            const message = document.createElement('div');
            message.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--card-bg);
                border: 2px solid var(--accent-green);
                border-radius: 15px;
                padding: 2rem;
                z-index: 10000;
                text-align: center;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.8);
            `;
            message.innerHTML = `
                <h3 style="color: var(--accent-green); margin-bottom: 1rem;">🔒 Security Verified</h3>
                <p style="color: var(--text-primary);">You've discovered our security easter egg!<br>Your attention to detail is appreciated.</p>
                <button onclick="this.parentElement.remove()" style="
                    background: var(--accent-green);
                    color: var(--bg-primary);
                    border: none;
                    padding: 0.5rem 1rem;
                    border-radius: 25px;
                    margin-top: 1rem;
                    cursor: pointer;
                ">Close</button>
            `;
            document.body.appendChild(message);
            clickCount = 0;
        }
    });
    
    // Reset click count after 3 seconds
    setInterval(() => {
        if (clickCount > 0) {
            clickCount = 0;
        }
    }, 3000);
    
    console.log('🔒 VaultKey loaded successfully. Your security is our priority.');
});
