import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { getDocuments } from "@/lib/api";
import AppLayout from "@/components/AppLayout";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Clock, CheckCircle2, XCircle, FileText } from "lucide-react";
import { format } from "date-fns";

const Dashboard = () => {
  const { user } = useAuth();
  const [documents, setDocuments] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchDocs();
  }, []);

  const fetchDocs = async () => {
    const data = await getDocuments();

    // 🔥 normalize backend data → your UI format
    const formatted = data.map((doc: any) => ({
      ...doc,
      submittedByName: doc.uploaded_by,
      submittedAt: doc.created_at,
      status: doc.status.toLowerCase(), // fix case
    }));

    setDocuments(formatted);
  };

  const myDocs = documents.filter((d) => d.uploaded_by === user?.name);

  const pending = myDocs.filter((d) => d.status === "pending").length;
  const approved = myDocs.filter((d) => d.status === "approved").length;
  const rejected = myDocs.filter((d) => d.status === "rejected").length;

  return (
    <AppLayout>
      <div className="space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">My Documents</h1>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="mr-2 h-4 w-4" /> Submit</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Submit Document</DialogTitle>
              </DialogHeader>

              {/* 👉 connect upload API here later */}
              <div className="space-y-3">
                <Input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
                <Textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
                <Button onClick={() => setOpen(false)}>Submit</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-4">
          <Stat label="Pending" value={pending} icon={Clock} />
          <Stat label="Approved" value={approved} icon={CheckCircle2} />
          <Stat label="Rejected" value={rejected} icon={XCircle} />
        </div>

        {/* LIST */}
        <Card>
          <CardHeader>
            <CardTitle>Documents</CardTitle>
          </CardHeader>
          <CardContent>
            {myDocs.length === 0 ? (
              <p>No documents</p>
            ) : (
              myDocs.map(doc => (
                <div key={doc.id} className="flex justify-between p-3 border rounded mb-2">
                  <div>
                    <p>{doc.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(doc.submittedAt), "MMM d")}
                    </p>
                  </div>
                  <StatusBadge status={doc.status} />
                </div>
              ))
            )}
          </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
};

const Stat = ({ label, value, icon: Icon }: any) => (
  <Card>
    <CardContent className="flex gap-3 p-4">
      <Icon />
      <div>
        <p>{value}</p>
        <p className="text-xs">{label}</p>
      </div>
    </CardContent>
  </Card>
);

export default Dashboard;