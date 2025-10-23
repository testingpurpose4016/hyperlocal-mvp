/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import * as React from "react";
import { useAppContext, useToast } from "../../../shared/providers";
import { useUpdateProfile, useGenerateUploadUrl } from "../hooks";
import { User } from "../../../shared/types";
import { Button, BottomSheet, Avatar, FloatingLabelInput, FloatingLabelTextarea, ImageUpload } from "../../../shared/components";
import { X, Camera, User as UserIcon } from "lucide-react";

export const EditProfileSheet = ({
  user,
  isOpen,
  onClose,
}: {
  user: User;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { mutate: updateProfile, isLoading: isSaving } =
    useUpdateProfile(onClose);
  const generateUploadUrl = useGenerateUploadUrl();
  const { t } = useAppContext();
  const { showToast } = useToast();

  const [formState, setFormState] = React.useState({ 
    name: '', 
    bio: '',
    professionalSkill: '',
    showInDirectory: false
  });
  const [profilePictureFile, setProfilePictureFile] = 
    React.useState<File | null>(null);
 
   React.useEffect(() => {
     if (isOpen) {
       setFormState({
         name: user.name,
         bio: user.bio || '',
         professionalSkill: user.professionalSkill || '',
         showInDirectory: user.showInDirectory || false
       });
       setProfilePictureFile(null); // Reset file on open
     }
   }, [user, isOpen]);

   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
     const { name, value, type } = e.target;
     const checked = (e.target as HTMLInputElement).checked;
     
     setFormState(prev => ({ 
       ...prev, 
       [name]: type === 'checkbox' ? checked : value 
     }));
   };
   
   const handleSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     
     let profilePictureId = undefined;
     
     // Handle file upload if a new file was selected
     if (profilePictureFile) {
       try {
         const uploadUrl = await generateUploadUrl();
         const result = await fetch(uploadUrl, {
           method: "POST",
           headers: { "Content-Type": profilePictureFile.type },
           body: profilePictureFile,
         });

         if (result.ok) {
           const { storageId } = await result.json();
           profilePictureId = storageId;
         } else {
           console.error("Upload failed");
           showToast("File upload failed", "error");
           return;
         }
       } catch (error) {
         console.error("Error uploading file:", error);
         showToast("Error uploading file", "error");
         return;
       }
     }
     
     // Call updateProfile with the file ID (or undefined if no new file)
     await updateProfile({ 
       ...formState, 
       profilePictureId: profilePictureId
     });
   };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} aria-labelledby="edit-profile-title" fullscreen>
      <div className="flex flex-col h-full">
        <header className="p-4 border-b border-border text-center relative flex-shrink-0">
          <h2 id="edit-profile-title" className="font-semibold text-lg">{t('user.editProfile.title') || 'Edit Profile'}</h2>
          <button type="button" onClick={onClose} aria-label={t('close') || 'Close'} className="absolute top-1/2 -translate-y-1/2 right-4 flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full hover:bg-accent"><X size={24} /></button>
        </header>
        <form onSubmit={handleSubmit} className="flex-grow p-4 overflow-y-auto space-y-6">
          <ImageUpload 
            label="Profile Picture"
            currentImage={user.profilePicture}
            onFileChange={setProfilePictureFile}
          />
           <FloatingLabelInput 
               id="name" 
               name="name"
               label={t('user.fullName') || 'Full Name'} 
               value={formState.name} 
               onChange={handleChange} 
               required 
           />
          <FloatingLabelTextarea 
              id="bio" 
              name="bio"
              label={t('user.bio') || 'Bio'} 
              value={formState.bio} 
              onChange={handleChange} 
              rows={3} 
              maxLength={160} 
          />
          <FloatingLabelInput 
              id="professionalSkill" 
              name="professionalSkill"
              label={t('user.professionalSkill') || 'Your Professional Skill'} 
              value={formState.professionalSkill} 
              onChange={handleChange} 
          />
          <div className="space-y-2">
            <label className="block text-sm font-medium mb-2">{t('user.showInDirectory.title') || 'Appear in Community Directory?'}</label>
            <div className="flex items-start space-x-3 mt-2">
              <label className="relative inline-flex items-center cursor-pointer mt-1">
                <input
                  id="showInDirectory"
                  name="showInDirectory"
                  type="checkbox"
                  checked={formState.showInDirectory}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-secondary rounded-full peer-focus:ring-2 peer-focus:ring-ring peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
              <p className="text-sm text-muted-foreground flex-1">
                {t('user.showInDirectory.description') || 'Allow others to find you by your skill.'}
              </p>
            </div>
          </div>
          <Button type="submit" className="w-full" isLoading={isSaving}>{t('saveChanges') || 'Save Changes'}</Button>
        </form>
      </div>
    </BottomSheet>
  );
};
