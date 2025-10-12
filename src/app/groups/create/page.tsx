import { CreateGroupForm } from "@/components/groups/create-group-form";
import { PageHeader } from "@/components/page-header";

export default function CreateGroupPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader title="Create a New Group" />
      <div className="flex-1 p-4 sm:p-6">
        <div className="max-w-2xl mx-auto">
            <CreateGroupForm />
        </div>
      </div>
    </div>
  );
}
