# Authentication Flow

## Organization Registration

1. Customer has to visit gsoft website
2. Click on register button, which will redirect to `https://auth.gs.mojgenie.in/web/register?interested_module=chat`
3. Laravel server loads the HTML page with following contents
    ```html
    <script>
        const gsoft = {
            action: 'register',
            module: 'auth',
            base_url: 'https://auth.gs.mojgenie.in/v1/',
            meta: {
                interested_module: 'chat',
            }
        };
    </script>
    <script src="//cdn.gs.mojgenie.in/app.js"></script>
    <script src="//localhost:3000"></script>
    ```
4. Javascript will show the registration page and ask the customer for registration details.
5. Validate and send the registration form details to the Laravel api: `/auth/register`
    ```js
    {
        // normal registration fields
        meta: {
            interested_module: 'chat',
        }
    }
    ```
6. Laravel server registers the customer as a new organization and does the following:
   1. Register new organization
   2. Register owner as a new user
   3. Create a default account
   4. Setup subdomains for organization and default account
   5. Sent an email with OTP for email verification
   6. Other setups such as roles, login policies etc.,
   7. Return basic login response with the following details:
        ```js
        // JSON API
        // organization based
        {
            "id": 123456, // user id
            "organization_id": 123456,
            "access_token": "28|hjajsd6172kjnbdf89723",
            "token_type": "Bearer",
            "is_email_verification_required": true,
            // 2fa fields
            "organizationDomain": "https:://subdomain.gs.mojgenie.in",
            "accountDomain": "https:://account-subdomain.gs.mojgenie.in",
        }
        ```
7. Front-end has to show the email verification screen requesting OTP.
   1. There will be an option to re-request OTP. The API for that is: `TODO`
8. Once an OTP entered by the user, front-end will send it to: `/auth/email/verify/otp`
9.  Server checks for OTP validity and respond appropriatly with a success or failure status.
10. Once OTP verification has been completed successfully, the front-end needs to show the subdomain and default account domain to the user.
11. Customer can visit the appropriate URL shown and login there.

## Login Flow

1. Customer visits an organization or account domain. Example: admin-airbyte.gs.mojgenie.in
2. Server sends a reponse as follows:
    ```html
    <script>
        const gsoft = {
            module: 'admin',
            base_url: 'https://admin-airbyte.gs.mojgenie.in/v1/',
        };
    </script>
    <script src="https://cdn.gs.mojgenie.in/app.js"></script>
    ```
3. Front-end checks for existing tokens in browser storage
4. If a token exists
   1. Front-end checks for token validity by trying to retrieve user profile.
   2. If the request is successful, the token is valid and you can consider the user as logged-in
   3. If the request failed, the token should be considered as invalid, and you should ask the user to login again.
5. If there is no token, then you should ask the user to login again.

### Email & Password

1. Front-end show email and password form
2. Try to login customer using email & password login api
3. Once successfull, carry out next set of common steps

### Login using link

1. Front-end should ask for the customer email
2. Front-end sends an API request to server for sending magic link to the email.
3. Front-end checks the response to make sure that email has been send successfully.
4. Once the customer has received the email, he can click on the login link on the email.
5. The signed link will be verified by Server, and will load the HTML as follows:
    ```html
    <script>
        const gsoft = {
            action: 'magic-link-login',
            status: 'success', // or failure
            message: "The secure login link you have visited is expired.",
            module: 'admin',
            base_url: 'https://admin-airbyte.gs.mojgenie.in/v1/',
            // on successfull login, include login response contents
            token: "28|shjkdgfiaqyuswe",
            token_type: "Bearer",
            // 2fa fields
            is_email_verification_required: false,
        };
    </script>
    <script src="https://cdn.gs.mojgenie.in/app.js"></script>
    ```
6. On failure status, front-end will show the message.
7. On success status, carry out next set of common steps

### Login using google

1. Front-end should do a browser redirect to appropriate URL for google login with appropriate information:
2. Server will redirect to google for login
3. Once the google auth process is completed, the server will redirect to appropriate organization/account domain with one or more token in query params
4. Based on the token value server will identify the user
5. The the server will send the following response back
    ```html
    <script>
        const gsoft = {
            action: 'google-login',
            status: 'success', // or failure
            message: "The user has cancelled the login flow",
            module: 'admin',
            base_url: 'https://admin-airbyte.gs.mojgenie.in/v1/',
            // on successfull login, include login response contents
            token: "28|shjkdgfiaqyuswe",
            token_type: "Bearer",
            // 2fa fields
            is_email_verification_required: false,
        };
    </script>
    <script src="https://cdn.gs.mojgenie.in/app.js"></script>
    ```
6. On failure status, front-end will show the message.
7. On success status, carry out next set of common steps

### Common steps

1. Check if `is_email_verification_required` is `true`
2. If email verification is required, take the user to email verification screen and complete email verification before proceeding further
   1. Call api to send email verification otp
   2. Show the OTP screen to user
   3. once the user enters otp, verify it
   4. on error, repeat the process
3. if 2fa is enabled under organization
   1. if the user doesn't have 2fa setup
      1. show the QR code page to setup 2fa
   2. once the user has 2fa setup, ask the user for 2fa otp code by showing that form
   3. once the user enters 2fa code, verify it with server. repeat the process as necessary on error
4. Once the above 2 processes are completed, show the admin home page