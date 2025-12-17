'use server';
import {authOptions} from "@/lib/authOptions";
import {ProfileInfoModel} from "@/models/ProfileInfo";
import mongoose from "mongoose";
import {getServerSession} from "next-auth";
import DOMPurify from 'isomorphic-dompurify';

export async function saveProfile(formData: FormData) {
  await mongoose.connect(process.env.MONGODB_URI as string);

  const session = await getServerSession(authOptions);
  if (!session) throw 'you need to be logged in';
  const email = session.user?.email;

  const {
    username, displayName, bio, coverUrl, avatarUrl,
  } = Object.fromEntries(formData);

  const sanitizedBio = DOMPurify.sanitize(bio as string);
  const sanitizedUsername = DOMPurify.sanitize(username as string);
  const sanitizedDisplayName = DOMPurify.sanitize(displayName as string);

  const profileInfoDoc = await ProfileInfoModel.findOne({email});
  if (profileInfoDoc) {
    profileInfoDoc.set({
      username: sanitizedUsername,
      displayName: sanitizedDisplayName,
      bio: sanitizedBio,
      coverUrl,
      avatarUrl,
    });
    await profileInfoDoc.save();
  } else {
    await ProfileInfoModel.create({
      username: sanitizedUsername,
      displayName: sanitizedDisplayName,
      bio: sanitizedBio,
      email,
      coverUrl,
      avatarUrl,
    });
  }

  return true;
}