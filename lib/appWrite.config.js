import { Platform } from "react-native";
import { Account, Client, Databases } from "react-native-appwrite";


const client = new Client()
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_Endpoint)
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID);


switch (Platform.OS) {
    case 'ios':
        client.setPlatform('ios', process.env.EXPO_PUBLIC_APPWRITE_BUNDLE_ID);
        break

    case 'android':
        client.setPlatform('android', process.env.EXPO_PUBLIC_APPWRITE_PACKAGE_NAME);
        break
}

const account = new Account(client);
const databases = new Databases(client);

export { account, databases };

