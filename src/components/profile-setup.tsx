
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
import { Upload, ArrowRight, Github, Linkedin, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useProfileStore } from '@/stores/profile-store';
import { useLanguageStore } from '@/stores/language-store';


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
  onBack: () => void;
};

export default function ProfileSetup({ onFinish, onBack }: ProfileSetupProps) {
  const [resumeFileName, setResumeFileName] = useState<string | null>(null);
  const { toast } = useToast();
  const { userData } = useProfileStore();
  const { text } = useLanguageStore();

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    register,
    setValue,
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: userData || {
      name: '',
      age: undefined,
      education: '',
      interest: '',
      photo: '',
      resume: '',
      linkedinUrl: '',
      githubUrl: '',
    },
  });

  useEffect(() => {
    if (userData) {
      reset(userData);
    }
  }, [userData, reset]);
  
  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check for file size (e.g., 5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          variant: 'destructive',
          title: text.fileTooLarge,
          description: text.fileTooLargeDescription,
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
          title: text.errorReadingFile,
          description: text.errorReadingFileDescription,
        });
      };
      reader.readAsText(file); // Reading as text for simplicity
    }
  };


  return (
    <Card className="w-full shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-accent">{text.completeYourProfile}</CardTitle>
        <CardDescription>{text.completeYourProfileDescription}</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit(onFinish)}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">{text.name}</Label>
            <Input id="name" {...register('name')} />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="age">{text.age}</Label>
                <Input id="age" type="number" {...register('age')} />
                {errors.age && <p className="text-sm text-destructive">{errors.age.message}</p>}
            </div>
             <div className="space-y-2">
                <Label htmlFor="interest">{text.primaryInterest}</Label>
                <Controller
                  name="interest"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder={text.selectInterest} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tech">{text.interestTech}</SelectItem>
                        <SelectItem value="business">{text.interestBusiness}</SelectItem>
                        <SelectItem value="medicine">{text.interestMedicine}</SelectItem>
                        <SelectItem value="arts">{text.interestArts}</SelectItem>
                        <SelectItem value="agriculture">{text.interestAgriculture}</SelectItem>
                        <SelectItem value="marketing">{text.interestMarketing}</SelectItem>
                        <SelectItem value="management">{text.interestManagement}</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.interest && <p className="text-sm text-destructive">{errors.interest.message}</p>}
              </div>
          </div>
          
           <div className="space-y-2">
            <Label htmlFor="education">{text.education}</Label>
            <Input id="education" placeholder={text.educationPlaceholder} {...register('education')} />
            {errors.education && <p className="text-sm text-destructive">{errors.education.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="linkedinUrl" className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4" />
                  {text.linkedinUrl}
                </Label>
                <Input id="linkedinUrl" placeholder="https://linkedin.com/in/yourname" {...register('linkedinUrl')} />
                {errors.linkedinUrl && <p className="text-sm text-destructive">{errors.linkedinUrl.message}</p>}
              </div>
              <div className="space-y-2">
                 <Label htmlFor="githubUrl" className="flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  {text.githubUrl}
                </Label>
                <Input id="githubUrl" placeholder="https://github.com/yourusername" {...register('githubUrl')} />
                {errors.githubUrl && <p className="text-sm text-destructive">{errors.githubUrl.message}</p>}
              </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="resume-upload">{text.uploadResume}</Label>
            <Button asChild variant="outline" className="w-full">
              <Label htmlFor="resume-upload" className="flex-1 cursor-pointer">
                <div className="flex items-center justify-center">
                    <Upload className="mr-2 h-4 w-4" />
                    {resumeFileName ? <span>{resumeFileName}</span> : <span>{text.chooseFile}</span>}
                </div>
                <input id="resume-upload" type="file" className="sr-only" accept=".pdf,.doc,.docx,.txt" onChange={handleResumeChange}/>
              </Label>
            </Button>
          </div>
        </CardContent>
        <CardFooter className="justify-between">
          <Button onClick={onBack} variant="ghost" size="icon" type="button">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">{text.goBack}</span>
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? text.saving : text.letsGo}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
