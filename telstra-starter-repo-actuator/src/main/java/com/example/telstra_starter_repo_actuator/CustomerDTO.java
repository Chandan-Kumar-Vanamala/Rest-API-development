package com.example.telstra_starter_repo_actuator;

public class CustomerDTO {
    
    private String iccid;
    private String name;
    private Boolean success;

    public void setSuccess(Boolean success)
    {
        this.success=success;
    }

    public Boolean getSuccess()
    {
        return this.success;
    }

    public void setName(String name)
    {
        this.name=name;
    }

    public String getName()
    {
        return this.name;
    }

    public void setIccid(String iccid)
    {
        this.iccid=iccid;
    }

    public String getIccid(){
        return this.iccid;
    }
}
