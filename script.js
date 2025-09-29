        // User accounts data
        const users = {
            'admin': { password: 'admin123', name: 'System Administrator', role: 'Administrator' },
            'manager': { password: 'manager123', name: 'John Doe', role: 'Manager' },
            'staff': { password: 'staff123', name: 'Jane Smith', role: 'Staff' }
        };

        // Check if user is already logged in
        function checkLoginStatus() {
            const isLoggedIn = localStorage.getItem('isLoggedIn');
            const username = localStorage.getItem('username');
            
            if (isLoggedIn === 'true' && username) {
                showApp(username);
            }
        }

        // Show the main application
        function showApp(username) {
            document.getElementById('login-page').style.display = 'none';
            document.getElementById('app-container').classList.remove('hidden');
            
            // Update user info
            const user = users[username];
            if (user) {
                document.getElementById('user-display-name').textContent = user.name;
                document.getElementById('user-role').textContent = user.role;
                
                // Update user info on all pages
                document.querySelectorAll('[id^="user-display-name"]').forEach(el => {
                    el.textContent = user.name;
                });
                document.querySelectorAll('[id^="user-role"]').forEach(el => {
                    el.textContent = user.role;
                });
            }
        }

        // Handle login form submission
        document.getElementById('login-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('remember-me').checked;
            const errorDiv = document.getElementById('login-error');
            
            // Validate credentials
            if (users[username] && users[username].password === password) {
                // Successful login
                errorDiv.textContent = '';
                
                // Save login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                
                if (rememberMe) {
                    localStorage.setItem('rememberMe', 'true');
                } else {
                    localStorage.removeItem('rememberMe');
                }
                
                showApp(username);
            } else {
                // Failed login
                errorDiv.textContent = 'Invalid username or password. Please try again.';
            }
        });

        // Handle logout
        document.getElementById('logout-btn').addEventListener('click', function() {
            // Clear login state
            localStorage.removeItem('isLoggedIn');
            
            // If "remember me" was not checked, clear username too
            if (localStorage.getItem('rememberMe') !== 'true') {
                localStorage.removeItem('username');
            }
            
            // Show login page and hide app
            document.getElementById('login-page').style.display = 'flex';
            document.getElementById('app-container').classList.add('hidden');
            
            // Clear login form
            document.getElementById('login-form').reset();
        });

        // Forgot password link
        document.getElementById('forgot-password').addEventListener('click', function(e) {
            e.preventDefault();
            alert('Please contact system administrator to reset your password.');
        });

        // Navigation functionality
        document.querySelectorAll('.button').forEach(button => {
            button.addEventListener('click', function() {
                if (this.id === 'logout-btn') return;
                
                const pageId = this.getAttribute('data-page') + '-page';
                
                // Update active button
                document.querySelectorAll('.button').forEach(btn => {
                    btn.classList.remove('active');
                });
                this.classList.add('active');
                
                // Show the selected page
                document.querySelectorAll('.page').forEach(page => {
                    page.classList.remove('active');
                });
                document.getElementById(pageId).classList.add('active');
                
                // On mobile, close sidebar after selection
                if (window.innerWidth <= 768) {
                    document.getElementById('sidebar').classList.remove('active');
                }
            });
        });

        // Mobile menu toggle
        document.getElementById('menuToggle').addEventListener('click', function() {
            document.getElementById('sidebar').classList.toggle('active');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(event) {
            const sidebar = document.getElementById('sidebar');
            const menuToggle = document.getElementById('menuToggle');
            
            if (window.innerWidth <= 768 && 
                sidebar.classList.contains('active') &&
                !sidebar.contains(event.target) &&
                !menuToggle.contains(event.target)) {
                sidebar.classList.remove('active');
            }
        });

        // Check login status when page loads
        document.addEventListener('DOMContentLoaded', function() {
            checkLoginStatus();
        });