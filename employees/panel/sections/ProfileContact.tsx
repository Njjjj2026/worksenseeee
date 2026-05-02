import Field from "@/components/ui/Field";
export default function ProfileContact({ form, editing, setForm }: any) {
  return (
    <div className="space-y-4">
      <Field label="Phone" editing={editing} value={form.phone} onChange={(v:string)=>setForm({...form,phone:v})}/>
      <Field label="Email" editing={editing} value={form.email} onChange={(v:string)=>setForm({...form,email:v})}/>
      <Field label="Address" editing={editing} value={form.address} onChange={(v:string)=>setForm({...form,address:v})}/>
      <Field label="Emergency Contact" editing={editing} value={form.emergency_contact} onChange={(v:string)=>setForm({...form,emergency_contact:v})}/>
    </div>
  );
}