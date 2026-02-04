package au.com.telstra.simcardactivator;

public class CustomerDTO {
    private String iccid;
    private String name;

    public void setName(String name)
    {
        this.name=name;
    }

    public void setIccid(String iccid)
    {
        this.iccid=iccid;
    }

    public String getName()
    {
        return this.name;
    }

    public String getIccid()
    {
        return this.iccid;
    }
}
