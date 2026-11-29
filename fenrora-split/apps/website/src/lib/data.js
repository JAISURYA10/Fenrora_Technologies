import { supabase, isSupabaseConfigured } from './supabase';
export const demoProjects = [
 {id:'demo-1',title:'Smart Agriculture Monitoring',slug:'smart-agriculture-monitoring',category:'Electronics & IoT',summary:'An IoT-based monitoring concept for soil conditions and environmental data.',description:'A connected agriculture prototype concept using sensors and a microcontroller to collect field data and make it easier to monitor growing conditions.',technologies:['ESP32','IoT','Sensors','Dashboard'],image_url:'',featured:true,published:true},
 {id:'demo-2',title:'AI Plant Disease Detection',slug:'ai-plant-disease-detection',category:'AI / Machine Learning',summary:'A computer-vision application concept for identifying plant leaf conditions.',description:'A machine-learning workflow concept that classifies leaf images and presents prediction results through a simple interface.',technologies:['Python','TensorFlow','Computer Vision','Streamlit'],image_url:'',featured:true,published:true},
 {id:'demo-3',title:'Retail POS Management',slug:'retail-pos-management',category:'Software Development',summary:'A point-of-sale system concept for billing, inventory and product management.',description:'A retail workflow application concept designed around quick billing, stock visibility and product management.',technologies:['React','Python','FastAPI','PostgreSQL'],image_url:'',featured:true,published:true},
 {id:'demo-4',title:'Mechanical Product Prototype',slug:'mechanical-product-prototype',category:'Mechanical Design',summary:'A concept for CAD modelling, visualization and prototype planning.',description:'A mechanical design concept covering 3D modelling, design iteration and prototype preparation.',technologies:['Fusion 360','CAD','3D Modelling'],image_url:'',featured:false,published:true}
];
export async function getProjects(){
 if(!isSupabaseConfigured) return demoProjects;
 const {data,error}=await supabase.from('projects').select('*').eq('published',true).order('created_at',{ascending:false});
 if(error) throw error; return data||[];
}
export async function submitEnquiry(payload){
 if(!isSupabaseConfigured) throw new Error('Enquiry form is not connected yet. Please contact us through WhatsApp or email.');
 const {error}=await supabase.from('enquiries').insert(payload); if(error) throw error;
}
export async function getAdminProjects(){const {data,error}=await supabase.from('projects').select('*').order('created_at',{ascending:false});if(error)throw error;return data||[];}
export async function saveProject(project){
 const payload={...project,updated_at:new Date().toISOString()}; delete payload.id;
 const q=project.id?supabase.from('projects').update(payload).eq('id',project.id):supabase.from('projects').insert(payload);
 const {error}=await q; if(error)throw error;
}
export async function deleteProject(id){const {error}=await supabase.from('projects').delete().eq('id',id);if(error)throw error;}
export async function getEnquiries(){const {data,error}=await supabase.from('enquiries').select('*').order('created_at',{ascending:false});if(error)throw error;return data||[];}
export async function updateEnquiry(id,status){const {error}=await supabase.from('enquiries').update({status}).eq('id',id);if(error)throw error;}
export async function uploadProjectImage(file){
 const ext=file.name.split('.').pop()?.toLowerCase()||'jpg'; const path=`${crypto.randomUUID()}.${ext}`;
 const {error}=await supabase.storage.from('project-images').upload(path,file,{upsert:false});if(error)throw error;
 return supabase.storage.from('project-images').getPublicUrl(path).data.publicUrl;
}