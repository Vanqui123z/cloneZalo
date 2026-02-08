import * as admin from 'firebase-admin';
import { Module, Global } from '@nestjs/common';
import serviceAccount from './firebase-service-account.json';

@Global()
@Module({
  providers: [
    {
      provide: 'FIREBASE_ADMIN',
      useFactory: () => {
        if (!admin.apps.length) {
          admin.initializeApp({
            credential: admin.credential.cert(
              serviceAccount as any
            ),
          });
        }
        return admin.app();
      },
    },
  ],
  exports: ['FIREBASE_ADMIN'],
})
export class FirebaseAdminModule {}
