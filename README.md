# Virtual Currencies - Bedtime Story Generator 🐱

This is an [Expo](https://expo.dev) project that generates bedtime stories about cats using OpenAI's API while managing virtual currencies through RevenueCat.

## Features

- **Bedtime Story Generation**: AI-powered cat stories perfect for children
- **Virtual Currency Management**: RevenueCat integration for currency validation and spending
- **Clean API Design**: RESTful endpoints with proper error handling

## API Endpoints

### POST /generate
Generates a bedtime story about cats.

**Request Body:**
```json
{
  "customerId": "string (required)",
  "currencyCode": "string (optional, default: 'COIN')"
}
```

**Response:**
```json
{
  "success": true,
  "story": "Once upon a time, there was a little cat named Whiskers...",
  "currencySpent": {
    "currency": "COIN",
    "amount": 1
  }
}
```

**Note:** Each request costs exactly 1 virtual currency, regardless of the story content.

## Environment Variables

Create a `.env` file in your project root with the following variables:

```env
# RevenueCat Configuration
RC_API_SECRET_KEY=your_revenuecat_secret_key
RC_PROJECT_ID=your_revenuecat_project_id

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key
```

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
