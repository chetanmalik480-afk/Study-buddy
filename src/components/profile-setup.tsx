
'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Upload, ArrowRight, Github, Linkedin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useProfileStore } from '@/stores/profile-store';


const profileSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().min(1, { message: 'Please enter a valid age.' }),
  education: z.string().min(2, { message: 'Please enter your education level.' }),
  interest: z.string({ required_error: 'Please select an interest.' }),
  photo: z.string().optional(),
  resume: z.string().optional(),
  linkedinUrl: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
  githubUrl: z.string().url({ message: "Please enter a valid URL." }).optional().or(z.literal('')),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

type ProfileSetupProps = {
  onFinish: (data: ProfileFormValues) => void;
};

export default function ProfileSetup({ onFinish }: ProfileSetupProps) {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [resumeFileName, setResumeFileName] = useState<string | null>(null);
  const { toast } = useToast();
  const { userData } = useProfileStore();

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    register,
    setValue,
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      age: undefined,
      education: '',
      interest: '',
      photo: '',
      resume: '',
      linkedinUrl: '',
      githubUrl: '',
      ...userData,
    },
  });

  useEffect(() => {
    if (userData) {
      reset(userData);
      if (userData.photo) {
        setPhotoPreview(userData.photo);
      }
    }
  }, [userData, reset]);


  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhotoPreview(result);
        setValue('photo', result);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check for file size (e.g., 5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          variant: 'destructive',
          title: 'File too large',
          description: 'Please upload a file smaller than 5MB.',
        });
        e.target.value = ''; // Clear the input
        return;
      }

      setResumeFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        // We will pass the text content to the AI, not the file itself.
        // For simplicity, we are passing the file name. 
        // In a real app, you would parse the text from the PDF/DOCX on the server.
        const fileContent = `File: ${file.name}, Type: ${file.type}, Size: ${file.size} bytes. Content would be extracted on the server.`;
        setValue('resume', fileContent);
      };
      reader.onerror = () => {
        toast({
          variant: 'destructive',
          title: 'Error reading file',
          description: 'There was an issue processing your file.',
        });
      };
      reader.readAsText(file); // Reading as text for simplicity
    }
  };


  return (
    <Card className="w-full shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-accent">Complete Your Profile</CardTitle>
        <CardDescription>Tell us a bit about yourself to get better recommendations.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onFinish)}>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="h-24 w-24 border-4 border-primary">
              <AvatarImage src={photoPreview || undefined} alt="Profile Photo" />
              <AvatarFallback>PIC</AvatarFallback>
            </Avatar>
            <Button asChild variant="outline">
              <Label htmlFor="photo-upload">
                <Upload className="mr-2 h-4 w-4" />
                Upload Photo
                <input id="photo-upload" type="file" className="sr-only" accept="image/*" onChange={handlePhotoChange} />
              </Label>
            </Button>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" {...register('name')} />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" {...register('age')} />
                {errors.age && <p className="text-sm text-destructive">{errors.age.message}</p>}
            </div>
             <div className="space-y-2">
                <Label htmlFor="interest">Primary Interest</Label>
                <Controller
                  name="interest"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tech">Tech</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="medicine">Medicine</SelectItem>
                        <SelectItem value="arts">Arts</SelectItem>
                        <SelectItem value="agriculture">Agriculture</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="management">Management</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.interest && <p className="text-sm text-destructive">{errors.interest.message}</p>}
              </div>
          </div>
          
           <div className="space-y-2">
            <Label htmlFor="education">Education</Label>
            <Input id="education" placeholder="e.g., High School, B.S. in Computer Science" {...register('education')} />
            {errors.education && <p className="text-sm text-destructive">{errors.education.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="linkedinUrl" className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn URL (Optional)
                </Label>
                <Input id="linkedinUrl" placeholder="https://linkedin.com/in/yourname" {...register('linkedinUrl')} />
                {errors.linkedinUrl && <p className="text-sm text-destructive">{errors.linkedinUrl.message}</p>}
              </div>
              <div className="space-y-2">
                 <Label htmlFor="githubUrl" className="flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  GitHub URL (Optional)
                </Label>
                <Input id="githubUrl" placeholder="https://github.com/yourusername" {...register('githubUrl')} />
                {errors.githubUrl && <p className="text-sm text-destructive">{errors.githubUrl.message}</p>}
              </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="resume-upload">Upload Resume/Marksheet (Optional)</Label>
            <Button asChild variant="outline" className="w-full">
              <Label htmlFor="resume-upload" className="flex-1 cursor-pointer">
                <div className="flex items-center justify-center">
                    <Upload className="mr-2 h-4 w-4" />
                    {resumeFileName ? <span>{resumeFileName}</span> : <span>Choose File</span>}
                </div>
                <input id="resume-upload" type="file" className="sr-only" accept=".pdf,.doc,.docx,.txt" onChange={handleResumeChange}/>
              </Label>
            </Button>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isSubmitting} className="ml-auto">
            {isSubmitting ? 'Saving...' : "Let's Go"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
