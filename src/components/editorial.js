const membership=document.querySelector('#membershipDialog');
document.querySelector('#membershipPreview').addEventListener('click',()=>membership.showModal());
document.querySelector('#membershipBrowse').addEventListener('click',()=>membership.close());
