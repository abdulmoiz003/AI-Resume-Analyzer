import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface JobRoleSelectorProps {
    jobRole: string;
    setJobRole: (role: string) => void;
    jobDescription: string;
    setJobDescription: (desc: string) => void;
}

export function JobRoleSelector({ jobRole, setJobRole, jobDescription, setJobDescription }: JobRoleSelectorProps) {
    return (
        <div className="space-y-6 text-left max-w-xl mx-auto">
            <div className="space-y-2">
                <Label htmlFor="job-role" className="text-white">Job Role / Title</Label>
                <Input
                    id="job-role"
                    placeholder="e.g. Senior Frontend Developer"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-emerald-500 focus:ring-emerald-500/20"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="job-description" className="text-white">Job Description (Optional)</Label>
                <Textarea
                    id="job-description"
                    placeholder="Paste the job description here for better analysis..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="min-h-[150px] bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-emerald-500 focus:ring-emerald-500/20"
                />
                <p className="text-xs text-gray-500">
                    Adding a job description helps us tailor the analysis to specific requirements.
                </p>
            </div>
        </div>
    );
}
