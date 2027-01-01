const requiredFields:Record<string,string[]>={
 service:['name','headline','intro','image','imageAlt','problems','capabilities','process','deliverables'],
 industry:['name','shortName','eyebrow','headline','intro','image','imageAlt','challenges','solutions','requirements','services','work','faqs'],
 case_study:['title','subtitle','industry','engagement','status','heroCards','overview','problem','built','stats','stack','prev','next'],
 insight:['title','excerpt','category','author','publishedAt','featuredImage','imageAlt','service','body'],
 global_config:['name','description','email','primaryNav','primaryCta','serviceGroups','companyNav','legalNav','socialLinks'],
};

export function validateContent(collection:string,value:unknown):string|null{
 if(!value||typeof value!=='object'||Array.isArray(value))return 'Content fields must be an object.';
 const data=value as Record<string,unknown>;
 for(const field of requiredFields[collection]??[]){const item=data[field];if(item===undefined||item===null||item===''||Array.isArray(item)&&item.length===0)return `Required content field “${field}” is missing.`}
 if(collection==='service'&&typeof data.slug==='string'&&data.slug.length>100)return 'Service slug is too long.';
 return null;
}
